import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const sourceRoot = path.join(root, "src", "content", "guides");
const outputRoot = path.join(root, "dist");
const configuredSiteUrl = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");
const errors = [];

async function listMarkdown(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listMarkdown(fullPath));
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(fullPath);
  }
  return files;
}

async function readRequired(filePath, label) {
  try {
    const details = await stat(filePath);
    if (!details.isFile() || details.size === 0) {
      errors.push(label + ": file is empty or not a regular file");
      return "";
    }
    return await readFile(filePath, "utf8");
  } catch {
    errors.push(label + ": file is missing");
    return "";
  }
}

function parseFrontmatter(source, label) {
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    errors.push(label + ": frontmatter is missing");
    return null;
  }
  const frontmatter = match[1];
  const scalar = (key) => {
    const found = frontmatter.match(new RegExp("^" + key + ":\\s*(.*?)\\s*$", "m"));
    if (!found) return "";
    const raw = found[1].trim();
    if (raw.startsWith('"')) {
      try { return JSON.parse(raw); } catch { return raw.slice(1, -1); }
    }
    if (raw.startsWith("'") && raw.endsWith("'")) return raw.slice(1, -1);
    return raw;
  };
  return {
    routeSlug: scalar("routeSlug"),
    lang: scalar("lang"),
    status: scalar("status") || "published",
    category: scalar("category"),
  };
}

const localeMaps = new Map();
for (const locale of ["en", "zh"]) {
  const files = await listMarkdown(path.join(sourceRoot, locale));
  const entries = new Map();
  for (const filePath of files) {
    const relative = path.relative(sourceRoot, filePath).split(path.sep).join("/");
    const source = await readRequired(filePath, relative);
    const metadata = parseFrontmatter(source, relative);
    if (!metadata) continue;
    if (metadata.lang !== locale) errors.push(relative + ": lang does not match its locale directory");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(metadata.routeSlug)) {
      errors.push(relative + ": routeSlug is missing or invalid");
      continue;
    }
    if (entries.has(metadata.routeSlug)) {
      errors.push(locale + "/" + metadata.routeSlug + ": duplicate routeSlug");
      continue;
    }
    entries.set(metadata.routeSlug, { ...metadata, filePath });
  }
  localeMaps.set(locale, entries);
}

const english = localeMaps.get("en") ?? new Map();
const chinese = localeMaps.get("zh") ?? new Map();
const allSlugs = new Set([...english.keys(), ...chinese.keys()]);
for (const slug of allSlugs) {
  const en = english.get(slug);
  const zh = chinese.get(slug);
  if (!en) errors.push(slug + ": Chinese Markdown has no English counterpart");
  if (!zh) errors.push(slug + ": English Markdown has no Chinese counterpart");
  if (en && zh && en.status !== zh.status) {
    errors.push(slug + ": English and Chinese publication statuses differ");
  }
}

async function validatePublished(locale, entry) {
  if (entry.status !== "published") return;
  const routeParts = locale === "zh"
    ? ["zh", "guides", entry.routeSlug, "index.html"]
    : ["guides", entry.routeSlug, "index.html"];
  const label = locale + "/" + entry.routeSlug;
  const htmlPath = path.join(outputRoot, ...routeParts);
  const html = await readRequired(htmlPath, label + " rendered page");
  if (!html) return;
  if (!/<h1(?:\s|>)/i.test(html)) errors.push(label + ": generated page has no H1");
  if (!/"@type"\s*:\s*"TechArticle"/.test(html)) errors.push(label + ": TechArticle JSON-LD is missing");
  if (!/"@type"\s*:\s*"FAQPage"/.test(html)) errors.push(label + ": FAQPage JSON-LD is missing");
  const widgetCount = (html.match(/data-diagnostic-widget/g) ?? []).length;
  if (widgetCount !== 1) errors.push(label + ": expected one automatic diagnostic widget, found " + widgetCount);
}

let publishedCount = 0;
for (const [locale, entries] of localeMaps) {
  for (const entry of entries.values()) {
    if (entry.status === "published") publishedCount += 1;
    await validatePublished(locale, entry);
  }
}

for (const locale of ["en", "zh"]) {
  const route = locale === "zh" ? ["zh", "guides", "index.html"] : ["guides", "index.html"];
  const label = locale + " guide index";
  const html = await readRequired(path.join(outputRoot, ...route), label);
  for (const marker of ["data-guide-filter-root", "data-guide-filter", "data-guide-card", "CollectionPage"]) {
    if (!html.includes(marker)) errors.push(label + ": missing " + marker);
  }
}

if (configuredSiteUrl) {
  let origin = "";
  try {
    const parsed = new URL(configuredSiteUrl);
    if (parsed.protocol !== "https:" || parsed.pathname !== "/" || parsed.search || parsed.hash) {
      throw new Error("SITE_URL must be an HTTPS origin only");
    }
    origin = parsed.origin;
  } catch (error) {
    errors.push("SITE_URL is invalid: " + String(error));
  }

  if (origin) {
    const sitemap = await readRequired(path.join(outputRoot, "sitemap.xml"), "production sitemap");
    if (sitemap) {
      const blocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
      const routePairs = [
        { en: "/guides/", zh: "/zh/guides/" },
        ...[...allSlugs].filter((slug) => {
          const en = english.get(slug);
          const zh = chinese.get(slug);
          return en?.status === "published" && zh?.status === "published";
        }).map((slug) => ({ en: "/guides/" + slug + "/", zh: "/zh/guides/" + slug + "/" })),
      ];
      for (const pair of routePairs) {
        for (const [locale, route, alternate] of [
          ["en", pair.en, pair.zh],
          ["zh", pair.zh, pair.en],
        ]) {
          const url = origin + route;
          const alternateUrl = origin + alternate;
          const block = blocks.find((item) => item.includes("<loc>" + url + "</loc>"));
          if (!block) {
            errors.push("sitemap.xml: missing " + url);
            continue;
          }
          if (!block.includes('hreflang="en"') || !block.includes('hreflang="zh-CN"') || !block.includes('hreflang="x-default"')) {
            errors.push("sitemap.xml: incomplete hreflang alternates for " + url);
          }
          if (!block.includes('href="' + alternateUrl + '"')) {
            errors.push("sitemap.xml: wrong " + locale + " alternate for " + url);
          }
        }
      }
    }
  }
}

if (errors.length) {
  console.error("[guides] Validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

console.log("[guides] Passed: " + publishedCount + " published bilingual guide routes, dynamic 1:1 routeSlug pairing, rendered H1/TechArticle/FAQPage/diagnostic widget, and both index pages.");
if (configuredSiteUrl) console.log("[guides] Production sitemap includes every published guide route and complete bilingual hreflang alternates.");
