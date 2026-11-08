import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("dist");
const siteUrl = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");

async function collectHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await collectHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".html") && entry.name !== "404.html") {
      files.push(fullPath);
    }
  }
  return files;
}

function routeFromFile(filePath) {
  const relative = path.relative(outputDirectory, filePath).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  return `/${relative.replace(/index\.html$/, "").replace(/\.html$/, "")}`.replace(/([^/])$/, "$1/");
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

if (!siteUrl) {
  console.log("[sitemap] SITE_URL is not configured; skipped sitemap generation.");
  process.exit(0);
}

const htmlFiles = await collectHtmlFiles(outputDirectory);
const routes = [...new Set(htmlFiles.map(routeFromFile))].sort();
const routeSet = new Set(routes);

function alternatePaths(route) {
  if (route.startsWith("/zh/")) {
    const english = route.replace(/^\/zh(?=\/|$)/, "") || "/";
    return { english, chinese: route };
  }
  return { english: route, chinese: `/zh${route === "/" ? "/" : route}` };
}

const urlEntries = routes.map((route) => {
  const alternates = alternatePaths(route);
  const canonical = `${siteUrl}${route}`;
  const links = [
    routeSet.has(alternates.english)
      ? `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(`${siteUrl}${alternates.english}`)}" />`
      : "",
    routeSet.has(alternates.chinese)
      ? `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(`${siteUrl}${alternates.chinese}`)}" />`
      : "",
    routeSet.has(alternates.english)
      ? `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${siteUrl}${alternates.english}`)}" />`
      : "",
  ].filter(Boolean).join("\n");

  return [
    "  <url>",
    `    <loc>${escapeXml(canonical)}</loc>`,
    links,
    "  </url>",
  ].filter(Boolean).join("\n");
});

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urlEntries,
  "</urlset>",
  "",
].join("\n");

await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap, "utf8");

const robotsPath = path.join(outputDirectory, "robots.txt");
let robots = "";
try {
  robots = await readFile(robotsPath, "utf8");
} catch {
  robots = "User-agent: *\nAllow: /\n";
}
const sitemapLine = `Sitemap: ${siteUrl}/sitemap.xml`;
if (!robots.split(/\r?\n/).some((line) => line.trim() === sitemapLine)) {
  robots = `${robots.trimEnd()}\n${sitemapLine}\n`;
  await writeFile(robotsPath, robots, "utf8");
}

console.log(`[sitemap] Generated sitemap.xml for ${routes.length} pages at ${siteUrl}.`);
