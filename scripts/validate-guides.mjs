import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const sourceRoot = path.join(root, "src", "content", "guides");
const outputRoot = path.join(root, "dist");
const configuredSiteUrl = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");
const expectedGuides = [
  { slug: "scf-convergence-troubleshooting", category: "computational" },
  { slug: "peer-review-revision-human-centred-editing", category: "manuscript" },
];
const errors = [];

async function listMarkdown(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listMarkdown(fullPath));
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(fullPath);
  }
  return files;
}

async function assertFile(filePath, label) {
  try {
    const details = await stat(filePath);
    if (!details.isFile() || details.size === 0) errors.push(label + ": file is empty or not a regular file");
    return await readFile(filePath, "utf8");
  } catch {
    errors.push(label + ": file is missing");
    return "";
  }
}

const sourceFiles = await listMarkdown(sourceRoot);
if (sourceFiles.length < expectedGuides.length * 2) {
  errors.push("Expected at least four guide source files (the two bilingual launch articles), found " + sourceFiles.length);
}

for (const language of ["en", "zh"]) {
  for (const expected of expectedGuides) {
    const sourcePath = path.join(sourceRoot, language, expected.slug + ".md");
    const source = await assertFile(sourcePath, language + "/" + expected.slug);
    const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---/);
    if (!frontmatter) {
      errors.push(language + "/" + expected.slug + ": frontmatter is missing");
      continue;
    }
    const fields = Object.fromEntries(
      [...frontmatter[1].matchAll(/^([A-Za-z][A-Za-z0-9]*):\s*["']?([^"'\n]+?)["']?\s*$/gm)]
        .map((match) => [match[1], match[2]]),
    );
    if (fields.routeSlug !== expected.slug) errors.push(language + "/" + expected.slug + ": routeSlug does not match the paired route");
    if (fields.category !== expected.category) errors.push(language + "/" + expected.slug + ": category is incorrect");
    if (fields.lang !== language) errors.push(language + "/" + expected.slug + ": lang is incorrect");
    if (fields.status !== "published") errors.push(language + "/" + expected.slug + ": guide is not published");
    if ((source.match(/^##\s+/gm) ?? []).length < 4) errors.push(language + "/" + expected.slug + ": article needs at least four H2 sections");
    if (!/^faqs:\s*$/m.test(frontmatter[1])) errors.push(language + "/" + expected.slug + ": FAQ metadata is missing");

    const routePrefix = language === "zh" ? path.join("zh", "guides") : "guides";
    const htmlPath = path.join(outputRoot, routePrefix, expected.slug, "index.html");
    const html = await assertFile(htmlPath, language + " page " + expected.slug);
    for (const marker of ["guide-toc", "guide-content", "guide-faq-item", "guide-conversion", "application/ld+json", '"@type":"Article"']) {
      if (!html.includes(marker)) errors.push(language + "/" + expected.slug + ": rendered page is missing " + marker);
    }
    if (!html.includes("FAQPage")) errors.push(language + "/" + expected.slug + ": FAQPage structured data is missing");
  }
}

for (const language of ["en", "zh"]) {
  const route = language === "zh" ? path.join("zh", "guides", "index.html") : path.join("guides", "index.html");
  const html = await assertFile(path.join(outputRoot, route), language + " guide index");
  for (const marker of ["data-guide-filter-root", "data-guide-filter", "data-guide-card", "CollectionPage"]) {
    if (!html.includes(marker)) errors.push(language + " guide index: missing " + marker);
  }
}

if (configuredSiteUrl) {
  const sitemap = await assertFile(path.join(outputRoot, "sitemap.xml"), "production sitemap");
  const origin = new URL(configuredSiteUrl).origin;
  const requiredUrls = [
    origin + "/guides/",
    origin + "/zh/guides/",
    ...expectedGuides.flatMap((expected) => [
      origin + "/guides/" + expected.slug + "/",
      origin + "/zh/guides/" + expected.slug + "/",
    ]),
  ];
  for (const url of requiredUrls) {
    if (!sitemap.includes("<loc>" + url + "</loc>")) errors.push("sitemap.xml: missing " + url);
  }
  for (const expected of expectedGuides) {
    const enUrl = origin + "/guides/" + expected.slug + "/";
    const zhUrl = origin + "/zh/guides/" + expected.slug + "/";
    for (const url of [enUrl, zhUrl]) {
      if (!sitemap.includes("<loc>" + url + "</loc>")) errors.push("sitemap.xml: missing " + url);
    }
    const blocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
    for (const url of [enUrl, zhUrl]) {
      const block = blocks.find((item) => item.includes("<loc>" + url + "</loc>"));
      if (!block) continue;
      if (!block.includes('hreflang="en"') || !block.includes('hreflang="zh-CN"') || !block.includes('hreflang="x-default"')) {
        errors.push("sitemap.xml: bilingual hreflang alternates are incomplete for " + url);
      }
    }
  }
}

if (errors.length) {
  console.error("[guides] Validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

console.log("[guides] Passed: two bilingual guides, category filters, article/FAQ JSON-LD, TOC, FAQ and conversion sections are present.");
if (configuredSiteUrl) console.log("[guides] Production sitemap includes all bilingual guide routes and hreflang alternates.");
