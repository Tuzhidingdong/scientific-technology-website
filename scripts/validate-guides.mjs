import { readFile, access } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const guidesPath = path.join(root, "src/data/guides.json");
const outputDirectory = path.join(root, "dist");
const siteUrl = (process.env.SITE_URL ?? "").trim().replace(/\\/+$/, "");
const guides = JSON.parse(await readFile(guidesPath, "utf8"));
const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}
async function exists(filePath) {
  try { await access(filePath); return true; } catch { return false; }
}
function stripMarkup(value) {
  return String(value ?? "").replace(/<[^>]*>/g, " ");
}

assert(Array.isArray(guides), "guides.json must contain an array.");
const bySlug = new Map();
for (const guide of guides) {
  if (!bySlug.has(guide.slug)) bySlug.set(guide.slug, []);
  bySlug.get(guide.slug).push(guide);
}

assert(bySlug.size === 12, "Expected exactly 12 seed topics; found " + bySlug.size + ".");
assert(guides.length === 24, "Expected 24 localized guide entries (12 EN + 12 ZH); found " + guides.length + ".");

for (const [slug, entries] of bySlug) {
  const locales = new Set(entries.map((entry) => entry.locale));
  assert(entries.length === 2, slug + ": expected exactly two localized entries.");
  assert(locales.has("en") && locales.has("zh"), slug + ": missing English or Chinese counterpart.");
  for (const guide of entries) {
    const prefix = slug + " [" + guide.locale + "]";
    assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(guide.slug), prefix + ": invalid slug.");
    assert(typeof guide.title === "string" && guide.title.trim().length >= 18, prefix + ": title is missing or too short.");
    assert(typeof guide.description === "string" && guide.description.length >= 60 && guide.description.length <= 220, prefix + ": description must be 60–220 characters.");
    assert(typeof guide.summary === "string" && guide.summary.trim().length >= 50, prefix + ": summary is missing or too short.");
    assert(Array.isArray(guide.keywords) && guide.keywords.length >= 3, prefix + ": add at least three long-tail keywords.");
    assert(Array.isArray(guide.sections) && guide.sections.length >= 4, prefix + ": add at least four substantive sections.");
    assert(Array.isArray(guide.faq) && guide.faq.length >= 2, prefix + ": add at least two FAQs.");
    assert(Array.isArray(guide.sources) && guide.sources.length >= 1, prefix + ": add authoritative references.");
    assert(Array.isArray(guide.related), prefix + ": related must be an array.");

    const ids = new Set();
    for (const section of guide.sections ?? []) {
      assert(section.id && /^[a-z0-9-]+$/.test(section.id), prefix + ": section has an invalid id.");
      assert(!ids.has(section.id), prefix + ": duplicate section id " + section.id + ".");
      ids.add(section.id);
      assert(section.heading && section.heading.trim().length > 6, prefix + ": section heading is too short.");
      const text = [section.heading, ...(section.paragraphs ?? []), ...(section.bullets ?? []), section.note ?? "", section.code ?? ""].join(" ");
      assert(stripMarkup(text).trim().length > 180, prefix + ": section " + section.id + " is too thin.");
    }
    for (const item of guide.sources ?? []) {
      try {
        const url = new URL(item.url);
        assert(url.protocol === "https:", prefix + ": reference URL must use HTTPS.");
      } catch {
        errors.push(prefix + ": invalid reference URL " + item.url + ".");
      }
    }
    for (const relatedSlug of guide.related ?? []) {
      assert(bySlug.has(relatedSlug), prefix + ": unknown related guide " + relatedSlug + ".");
    }

    const relativePath = guide.locale === "zh"
      ? path.join("zh", "guides", slug, "index.html")
      : path.join("guides", slug, "index.html");
    const htmlPath = path.join(outputDirectory, relativePath);
    assert(await exists(htmlPath), prefix + ": generated page is missing at dist/" + relativePath + ".");
    if (await exists(htmlPath)) {
      const html = await readFile(htmlPath, "utf8");
      assert(html.includes(guide.title), prefix + ": generated page does not contain the guide title.");
      assert(/<h1[\\s>]/i.test(html), prefix + ": generated page has no H1.");
      assert(html.includes('"@type":"TechArticle"'), prefix + ": TechArticle JSON-LD is missing.");
      assert(html.includes('"@type":"FAQPage"'), prefix + ": FAQPage JSON-LD is missing.");
      if (siteUrl) {
        const expectedCanonical = siteUrl + (guide.locale === "zh" ? "/zh/guides/" : "/guides/") + slug + "/";
        assert(html.includes('rel="canonical" href="' + expectedCanonical + '"'), prefix + ": canonical URL is missing or incorrect.");
        assert(html.includes('hreflang="en"') && html.includes('hreflang="zh-CN"'), prefix + ": bilingual hreflang links are missing.");
      }
    }
  }
}

const indexPaths = ["guides/index.html", "zh/guides/index.html"];
for (const relativePath of indexPaths) {
  assert(await exists(path.join(outputDirectory, relativePath)), "Guide index is missing: dist/" + relativePath + ".");
}

if (errors.length) {
  console.error("[validate-guides] Failed with " + errors.length + " issue(s):");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

console.log("[validate-guides] Passed: 12 topics, 24 localized articles, 2 index pages, source/FAQ/schema and route checks.");
