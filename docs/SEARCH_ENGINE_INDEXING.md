# Search engine indexing / 搜索引擎收录

This guide records the owner-side steps for registering the production site with Google Search Console and Bing Webmaster Tools. It does not store verification tokens or grant either service access to the owner's accounts.

本文记录正式网站接入 Google Search Console 和 Bing Webmaster Tools 的账户侧步骤。仓库不保存域名验证令牌，也不代替站点所有者授权搜索引擎账户。

## Canonical site / 正式站点

- Domain property: `aequoai.com`
- Canonical origin: `https://aequoai.com`
- Sitemap: `https://aequoai.com/sitemap.xml`
- Robots: `https://aequoai.com/robots.txt`
- The `www.aequoai.com` hostname redirects to the apex hostname with a Cloudflare 301 Single Redirect.

Use the Domain property `aequoai.com` rather than creating separate properties for HTTP, HTTPS, or `www`. A Domain property includes the root domain and its subdomains.

## 1. Verify the domain in Google Search Console / Google 域名验证

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Choose **Add property** and select **Domain** (not URL prefix).
3. Enter `aequoai.com`.
4. Select the DNS TXT verification method and copy the exact TXT value Google provides. The value normally begins with `google-site-verification=`.
5. In Cloudflare, open the `aequoai.com` zone → **DNS → Records** and add a record:
   - Type: `TXT`
   - Name: `@` (or the zone apex, according to the Cloudflare form)
   - Content: paste the exact value from Google
   - TTL: Auto
6. Save the record, return to Search Console, and select **Verify**. DNS visibility may take time; if verification fails immediately, confirm the record value and retry later.
7. Keep the verification TXT record in DNS after verification. Do not commit the token to this repository.

Do not change the existing website CNAME, MX, SPF, DKIM, or DMARC records while adding the verification TXT record.

## 2. Submit the sitemap to Google / 向 Google 提交 sitemap

After the Domain property is verified:

1. Open the property `aequoai.com`.
2. Go to **Indexing → Sitemaps**.
3. Enter `sitemap.xml` and submit.
4. Confirm that the sitemap is accepted and inspect any fetch or parsing errors shown in the report.

The production build generates the sitemap from the static HTML output, with the English and Simplified Chinese language alternates. The same sitemap URL is declared in `robots.txt`.

For a small number of priority pages, use **URL Inspection** to test the live URL and optionally request indexing. Start with:
- `https://aequoai.com/`
- `https://aequoai.com/zh/`
- `https://aequoai.com/products/`
- `https://aequoai.com/services/`

Submitting a sitemap or requesting indexing is a discovery/crawl request, not a guarantee of inclusion or ranking. Do not repeatedly request indexing for the same URL.

## 3. Add the site to Bing Webmaster Tools / 接入 Bing

Recommended method:

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Sign in and choose **Import from Google Search Console**.
3. Authorize the account connection, select the verified `aequoai.com` property, and import it.
4. Check **Sitemaps** and confirm that `https://aequoai.com/sitemap.xml` is present. If it was not imported, submit that URL manually.

Alternatively, add `https://aequoai.com` manually and complete one of Bing's ownership verification methods.

## 4. Monitoring / 后续监测

Check these reports periodically after the properties are verified:

- **Sitemaps**: last read time, discovered URLs, processing errors.
- **Page indexing / Index coverage**: indexed URLs and exclusion reasons.
- **URL Inspection**: Google-selected canonical, crawl availability, and indexing state for key pages.
- **Security & Manual Actions**: any site-wide security issue or manual action.

A newly launched site may take days or weeks to be crawled and indexed. A successful submission does not mean every URL will be indexed. Evaluate the actual reported reasons before changing site code.

## Current status / 当前状态

Update this section after completing the account-side steps:

- [ ] Google Search Console Domain property verified
- [ ] Google sitemap submitted and accepted
- [ ] Bing Webmaster Tools property imported or verified
- [ ] Bing sitemap confirmed
- [ ] Initial indexing reports reviewed

## Official documentation / 官方文档

- [Google: Verify your site ownership](https://support.google.com/webmasters/answer/9008080)
- [Google: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google: URL Inspection tool](https://support.google.com/webmasters/answer/9012289)
- [Bing: Add and verify a site](https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b)
- [Bing: Sitemaps](https://www2.bing.com/webmasters/help/sitemaps-3b5cf6ed)
