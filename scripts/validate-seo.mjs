import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("dist");
const configuredSiteUrl = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");

async function collectHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectHtmlFiles(fullPath));
    else if (entry.isFile() && entry.name.endsWith(".html") && entry.name !== "404.html") files.push(fullPath);
  }
  return files;
}

function routeFromFile(filePath) {
  const relative = path.relative(outputDirectory, filePath).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  return "/" + relative.replace(/index\.html$/, "").replace(/\.html$/, "").replace(/([^/])$/, "$1/");
}

const files = await collectHtmlFiles(outputDirectory);
const robotsPath = path.join(outputDirectory, "robots.txt");
let robots = "";
try {
  robots = await readFile(robotsPath, "utf8");
} catch {
  throw new Error("[seo-check] robots.txt is missing.");
}

if (!configuredSiteUrl) {
  const errors = [];
  for (const filePath of files) {
    const route = routeFromFile(filePath);
    const html = await readFile(filePath, "utf8");
    if (!/<meta\s+name=["']robots["']\s+content=["']noindex,\s*nofollow["']/i.test(html)) {
      errors.push(route + ": preview page is missing noindex,nofollow");
    }
    if (/<link\s+rel=["']canonical["']/i.test(html) || /hreflang=/i.test(html)) {
      errors.push(route + ": preview page unexpectedly declares production SEO URLs");
    }
  }
  if (!/Disallow:\s*\//i.test(robots)) errors.push("robots.txt: preview build does not disallow crawling");
  if (errors.length) {
    console.error("[seo-check] Preview guard failed:");
    for (const error of errors) console.error(" - " + error);
    process.exit(1);
  }
  console.log("[seo-check] Passed preview guard: " + files.length + " pages are noindex and robots.txt disallows crawling.");
  process.exit(0);
}

let siteUrl;
try {
  siteUrl = new URL(configuredSiteUrl);
} catch {
  throw new Error("[seo-check] SITE_URL is not a valid absolute URL.");
}
if (siteUrl.protocol !== "https:" || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash) {
  throw new Error("[seo-check] SITE_URL must be an HTTPS origin only.");
}
const origin = siteUrl.origin;
const expectedRoutes = new Set(files.map(routeFromFile));
const errors = [];

for (const filePath of files) {
  const route = routeFromFile(filePath);
  const html = await readFile(filePath, "utf8");
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1];
  const expectedCanonical = origin + route;
  if (canonical !== expectedCanonical) {
    errors.push(route + ": canonical mismatch (expected " + expectedCanonical + ", got " + (canonical ?? "missing") + ")");
  }

  const alternates = Object.fromEntries(
    [...html.matchAll(/<link\s+rel=["']alternate["']\s+hreflang=["']([^"']+)["']\s+href=["']([^"']+)["']/gi)]
      .map((match) => [match[1], match[2]]),
  );
  const englishRoute = route.startsWith("/zh/") ? (route.replace(/^\/zh(?=\/|$)/, "") || "/") : route;
  const chineseRoute = route.startsWith("/zh/") ? route : "/zh" + (route === "/" ? "/" : route);
  if (expectedRoutes.has(englishRoute) && alternates.en !== origin + englishRoute) {
    errors.push(route + ": missing or incorrect hreflang=en");
  }
  if (expectedRoutes.has(chineseRoute) && alternates["zh-CN"] !== origin + chineseRoute) {
    errors.push(route + ": missing or incorrect hreflang=zh-CN");
  }
  if (expectedRoutes.has(englishRoute) && alternates["x-default"] !== origin + englishRoute) {
    errors.push(route + ": missing or incorrect hreflang=x-default");
  }
  if (html.includes(".pages.dev")) errors.push(route + ": generated HTML contains a pages.dev reference");
}

const sitemapPath = path.join(outputDirectory, "sitemap.xml");
let sitemap = "";
try {
  sitemap = await readFile(sitemapPath, "utf8");
} catch {
  errors.push("sitemap.xml: file is missing");
}

const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const decodedLocations = locations.map((value) => value
  .replaceAll("&amp;", "&")
  .replaceAll("&quot;", '"')
  .replaceAll("&apos;", "'")
  .replaceAll("&lt;", "<")
  .replaceAll("&gt;", ">"));
if (decodedLocations.length !== expectedRoutes.size) {
  errors.push("sitemap.xml: expected " + expectedRoutes.size + " locations, found " + decodedLocations.length);
}
for (const route of expectedRoutes) {
  if (!decodedLocations.includes(origin + route)) errors.push("sitemap.xml: missing " + origin + route);
}
if (!robots.split(/\r?\n/).some((line) => line.trim() === "Sitemap: " + origin + "/sitemap.xml")) {
  errors.push("robots.txt: sitemap directive is missing or incorrect");
}
if (sitemap.includes(".pages.dev") || robots.includes(".pages.dev")) {
  errors.push("SEO files contain a pages.dev reference");
}

if (errors.length) {
  console.error("[seo-check] Failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

console.log("[seo-check] Passed: " + files.length + " HTML pages, canonical URLs, bilingual hreflang, sitemap and robots.txt use " + origin + ".");
