# Search engine indexing / 搜索引擎收录

This guide records the owner-side steps for registering the production site with Google Search Console and Bing Webmaster Tools. It does not store verification tokens or grant either service access to the owner's accounts.

本文记录正式网站接入 Google Search Console 和 Bing Webmaster Tools 的账户侧步骤。验证令牌只保存在 Cloudflare Pages Production 环境变量中，不写入 Git 仓库。

## Canonical site / 正式站点

- Canonical origin: `https://aequoai.com`
- Google Search Console property: URL-prefix property `https://aequoai.com/`
- Sitemap: `https://aequoai.com/sitemap.xml`
- Robots: `https://aequoai.com/robots.txt`
- The `www.aequoai.com` hostname redirects to the apex hostname with a Cloudflare 301 Single Redirect.

The URL-prefix property is intentional: the production apex hostname is connected to Cloudflare Pages through a proxied CNAME. Cloudflare does not support queries for other record types on the same name as a proxied CNAME. Do not try to add Google's TXT verification record at the root (`@`) alongside the existing Pages CNAME, and do not delete or replace the Pages record just for verification.

这里刻意采用 URL-prefix 属性：正式根域名通过 Proxied CNAME 连接 Cloudflare Pages。Cloudflare 对 Proxied CNAME 的同名主机不支持查询其他记录类型。因此不要在现有 Pages CNAME 的根域名 `@` 上再添加 Google TXT 记录，也不要为了验证而删除或替换 Pages 记录。

## 1. Verify with an HTML tag / 使用 HTML 标签验证

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Choose **Add property → URL prefix** (not Domain).
3. Enter exactly `https://aequoai.com/`.
4. Select the **HTML tag** verification method. Google will display a tag similar to:
   `<meta name="google-site-verification" content="TOKEN" />`
5. Copy only the value of the `content` attribute. Do not copy the whole HTML tag.
6. In Cloudflare, open **Workers & Pages → aequoai → Settings → Variables and secrets → Production**. Add a plain-text variable:
   - Name: `GOOGLE_SITE_VERIFICATION`
   - Value: the token copied from Google's `content` attribute (without quotes)
7. Save the setting and trigger a new Production deployment so the static HTML is rebuilt with the verification tag. Keep the existing `SITE_URL=https://aequoai.com` variable unchanged.
8. After deployment, open the page source of `https://aequoai.com/` and confirm it contains `name="google-site-verification"` with the exact token. Return to Search Console and click **Verify**.
9. Keep the variable in the Production environment after verification. Do not set it for Preview builds or commit the token to Git.

The generated HTML includes the verification meta tag only when this variable is present in a production (indexable) build.

## 2. Submit the sitemap to Google / 向 Google 提交 sitemap

After the URL-prefix property is verified:

1. Open the property `https://aequoai.com/`.
2. Go to **Indexing → Sitemaps**.
3. Enter `sitemap.xml` and submit.
4. Confirm that the sitemap is accepted and inspect any fetch or parsing errors shown in the report.

The production build generates the sitemap from static HTML output, with the English and Simplified Chinese language alternates. The same sitemap URL is declared in `robots.txt`.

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
3. Authorize the account connection, select the verified `https://aequoai.com/` property, and import it.
4. Check **Sitemaps** and confirm that `https://aequoai.com/sitemap.xml` is present. If it was not imported, submit that URL manually.

Alternatively, add `https://aequoai.com/` manually and complete one of Bing's ownership verification methods.

## 4. Monitoring / 后续监测

Check these reports periodically after the properties are verified:

- **Sitemaps**: last read time, discovered URLs, processing errors.
- **Page indexing / Index coverage**: indexed URLs and exclusion reasons.
- **URL Inspection**: Google-selected canonical, crawl availability, and indexing state for key pages.
- **Security & Manual Actions**: any site-wide security issue or manual action.

A newly launched site may take days or weeks to be crawled and indexed. A successful submission does not mean every URL will be indexed. Evaluate the actual reported reasons before changing site code.

## Current status / 当前状态

Update this section after completing the account-side steps:

- [x] Google Search Console URL-prefix property verified (2026-11-08)
- [x] Google sitemap submitted successfully (Google will process it periodically; processing status is still to be monitored)
- [x] Bing Webmaster Tools property imported from Google Search Console (2026-11-08)
- [x] Bing sitemap confirmed: 1 known sitemap, 0 errors, 0 warnings, 20 URLs discovered (2026-11-08)
- [ ] Initial indexing reports reviewed

## Official documentation / 官方文档

- [Google: Add a website or platform property](https://support.google.com/webmasters/answer/34592)
- [Google: Verify your site ownership](https://support.google.com/webmasters/answer/9008080)
- [Google: URL Inspection tool](https://support.google.com/webmasters/answer/9012289)
- [Google: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Cloudflare: Proxied CNAME record limitations](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/)
- [Bing: Add and verify a site](https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b)
- [Bing: Sitemaps](https://www2.bing.com/webmasters/help/sitemaps-3b5cf6ed)
