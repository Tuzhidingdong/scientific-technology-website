import { access, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("dist");
const htmlFiles = [];

async function collectHtml(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) await collectHtml(fullPath);
    else if (entry.isFile() && entry.name.endsWith(".html") && entry.name !== "404.html") htmlFiles.push(fullPath);
  }
}

async function exists(filePath) {
  try { await access(filePath); return true; } catch { return false; }
}

function routeFromFile(filePath) {
  const relative = path.relative(outputDirectory, filePath).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  return "/" + relative.replace(/index\.html$/, "").replace(/\.html$/, "").replace(/([^/])$/, "$1/");
}

await collectHtml(outputDirectory);
const failures = [];
let checked = 0;

for (const filePath of htmlFiles) {
  const html = await readFile(filePath, "utf8");
  const sourceRoute = routeFromFile(filePath);
  const hrefs = [...html.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)].map((match) => match[1]);
  for (const href of hrefs) {
    if (!href || href.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(href)) continue;
    let parsed;
    try { parsed = new URL(href, "https://aequo.invalid"); } catch { failures.push(sourceRoute + ": invalid href " + href); continue; }
    if (parsed.origin !== "https://aequo.invalid") continue;
    let pathname;
    try { pathname = decodeURIComponent(parsed.pathname); } catch { failures.push(sourceRoute + ": malformed URL encoding in " + href); continue; }
    const candidate = path.resolve(outputDirectory, "." + pathname);
    if (candidate !== outputDirectory && !candidate.startsWith(outputDirectory + path.sep)) {
      failures.push(sourceRoute + ": link escapes output directory: " + href);
      continue;
    }
    let target = candidate;
    if (pathname.endsWith("/")) target = path.join(candidate, "index.html");
    else {
      try {
        const targetStat = await stat(candidate);
        if (targetStat.isDirectory()) target = path.join(candidate, "index.html");
      } catch {
        if (!path.extname(candidate)) target = path.join(candidate, "index.html");
      }
    }
    checked += 1;
    if (!(await exists(target))) failures.push(sourceRoute + ": missing internal target for " + href);
  }
}

if (failures.length) {
  console.error("[internal-links] Failed: " + failures.length + " broken or unsafe link(s) across " + htmlFiles.length + " pages.");
  for (const failure of failures) console.error(" - " + failure);
  process.exit(1);
}

console.log("[internal-links] Passed: checked " + checked + " internal links across " + htmlFiles.length + " pages.");
