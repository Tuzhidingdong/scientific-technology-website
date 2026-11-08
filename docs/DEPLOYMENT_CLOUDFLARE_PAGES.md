# Cloudflare Pages deployment / Cloudflare Pages 部署说明

This repository is deployed as a static Astro site on Cloudflare Pages. The production project is already connected to GitHub.

本仓库使用 Cloudflare Pages 部署为 Astro 静态网站，生产项目已连接 GitHub。

## Current production configuration / 当前生产配置

| Setting | Value |
|---|---|
| GitHub repository | `Tuzhidingdong/scientific-technology-website` |
| Cloudflare Pages project | `aequoai` |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node.js | `22.23.4` (`.nvmrc`) |
| Production `SITE_URL` | `https://aequoai.com` |

Cloudflare Pages automatically builds new production deployments when commits are pushed to `main`.

向 `main` 推送新提交后，Cloudflare Pages 会自动构建新的生产部署。

## Environment variables / 环境变量

Set this variable in **Settings → Variables and secrets → Production**:

| Variable | Value |
|---|---|
| `SITE_URL` | `https://aequoai.com` |

Keep `SITE_URL` out of the Preview environment. When it is absent, the build deliberately:
- omits production canonical and hreflang URLs;
- adds `noindex, nofollow` to generated HTML pages;
- writes a `robots.txt` that disallows crawling;
- skips the production sitemap.

只在 **Production** 环境设置 `SITE_URL`，Preview 环境不要设置。未设置该变量时，构建会省略正式域名的 canonical/hreflang，添加 `noindex, nofollow`，并生成禁止爬取的 `robots.txt)，同时跳过正式 sitemap。

## Canonical domain and DNS / 主域名与 DNS

The intended canonical website origin is:

- `https://aequoai.com`

The Pages project has both `aequoai.com` and `www.aequoai.com` listed as custom domains. The DNS records previously configured in Cloudflare are proxied CNAME records pointing to `aequoai.pages.dev`.

正式 canonical 域名为 `https://aequoai.com`。Pages 项目已添加 `aequoai.com` 和 `www.aequoai.com)，Cloudflare DNS 中的两条记录为开启代理的 CNAME，目标为 `aequoai.pages.dev`。

Do not delete or replace these records casually. A host redirect is configured separately from the Pages custom-domain mapping.

不要随意删除或替换现有 DNS 记录。主机名跳转与 Pages 自定义域名绑定是两个独立配置。

## Optional www → apex redirect / 可选的 www → 主域名跳转

To make `aequoai.com` the single public hostname, create a Cloudflare Bulk Redirect:

| Field | Value |
|---|---|
| Source URL | `https://www.aequoai.com` |
| Target URL | `https://aequoai.com` |
| Status code | `301` |
| Preserve query string | Enabled |
| Subpath matching | Enabled |
| Preserve path suffix | Enabled |
| Include subdomains | Disabled |

In the Cloudflare dashboard:
1. Open **Rules → Bulk Redirects** (the exact navigation label may appear under **Rules**).
2. Create a redirect list and add the source and target above.
3. Save the list, then create and enable a Bulk Redirect rule that uses it.
4. Verify that `https://www.aequoai.com/products/` redirects to `https://aequoai.com/products/` with HTTP 301 and preserves the path.

在 Cloudflare 控制台中：
1. 打开 **Rules → Bulk Redirects**（具体入口可能显示在 Rules 下）。
2. 创建 Redirect List，填入上述来源地址和目标地址。
3. 保存列表，再创建并启用引用该列表的 Bulk Redirect 规则。
4. 检查 `https://www.aequoai.com/products/` 是否以 HTTP 301 跳转到 `https://aequoai.com/products/`，并保留路径。

Cloudflare's current Pages guide documents this Bulk Redirect pattern. Do not create a second rule if an equivalent redirect is already active.

Cloudflare 当前 Pages 官方指南采用 Bulk Redirect 方式实现该跳转。如已存在等效规则，不要重复创建。

## SEO build checks / SEO 构建检查

The production build:
1. Runs `astro check`.
2. Builds all static English and Chinese routes.
3. Generates `sitemap.xml` from the built HTML files, including matching `en`, `zh-CN`, and `x-default` alternates where both language routes exist.
4. Adds the absolute sitemap URL to `robots.txt`.
5. Runs `scripts/validate-seo.mjs` to check every canonical URL, language alternate, sitemap location, and robots sitemap directive.

生产构建将执行 Astro 检查、生成中英文静态路由、生成双语 sitemap 与 robots 声明，并由 `scripts/validate-seo.mjs` 校验 canonical、hreflang、sitemap 覆盖和 robots 声明。

## Contact form / 联系表单

The contact pages are bilingual, but the hosted form endpoint is intentionally not configured yet. Before activating the enquiry form, publish a hosted form (for example, Tally), then set `contact.formUrl` in `src/config/site.ts` to its public URL. Do not invent an email address or point the form to an unmonitored inbox.

中英文联系页面已建立，但托管表单地址尚未配置。启用询单表单前，需要先发布托管表单（例如 Tally），再将公开地址填入 `src/config/site.ts` 的 `contact.formUrl`。不要编造商务邮箱，也不要把表单指向无人维护的收件箱。

## Security and operations / 安全与运维

- Do not paste Cloudflare passwords, API tokens, or GitHub credentials into chat.
- Keep existing MX, SPF, DKIM, and DMARC records if the domain is used for email.
- The contact form should warn visitors not to upload unpublished or confidential materials until a secure transfer workflow exists.
- Product maturity and licence labels must reflect each repository's actual status.

- 不要在聊天中粘贴 Cloudflare 密码、API Token 或 GitHub 凭据。
- 若域名用于邮箱，必须保留现有 MX、SPF、DKIM 和 DMARC 记录。
- 在安全文件传输流程建立之前，联系表单应提醒访客不要上传未发表或保密材料。
- 产品成熟度和许可证描述必须与各仓库实际情况一致。
