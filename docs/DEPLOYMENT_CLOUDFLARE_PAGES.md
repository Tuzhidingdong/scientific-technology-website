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
| `GOOGLE_SITE_VERIFICATION` | Optional Google Search Console HTML-tag token; Production only |

Set `GOOGLE_SITE_VERIFICATION` only when completing Google Search Console HTML-tag verification for the `https://aequoai.com/` URL-prefix property. Its value is the token inside Google's `content` attribute, not the full meta tag. The layout emits the meta tag only in indexable production pages. Save the variable and trigger a new Production deployment before clicking Verify in Search Console. Because Pages output is static, saving the variable alone does not rewrite the deployed HTML; the next Production build is required.

Do not add a TXT verification record at the root name while the proxied Cloudflare Pages CNAME occupies that hostname: Cloudflare does not support other record-type queries on the same name as a proxied CNAME. Do not delete the Pages CNAME.

Keep `SITE_URL` and `GOOGLE_SITE_VERIFICATION` out of the Preview environment. When `SITE_URL` is absent, the build deliberately:
- omits production canonical and hreflang URLs;
- adds `noindex, nofollow` to generated HTML pages;
- writes a `robots.txt` that disallows crawling;
- skips the production sitemap.

只在 **Production** 环境设置 `SITE_URL`，Preview 环境不要设置。未设置该变量时，构建会省略正式域名的 canonical/hreflang，添加 `noindex, nofollow`，并生成禁止爬取的 `robots.txt`，同时跳过正式 sitemap。

## Canonical domain and DNS / 主域名与 DNS

The intended canonical website origin is `https://aequoai.com`.

Pages lists both `aequoai.com` and `www.aequoai.com` as custom domains. The Cloudflare DNS records shown during setup are proxied CNAME records pointing to `aequoai.pages.dev`.

正式 canonical 域名为 `https://aequoai.com`。Pages 项目已添加 `aequoai.com` 和 `www.aequoai.com`，Cloudflare DNS 中现有记录为开启代理的 CNAME，目标为 `aequoai.pages.dev`。由于根域名的 Proxied CNAME 占用了同名主机，不要直接在 `@` 添加 Google TXT 验证记录；请使用 Google Search Console 的 URL-prefix + HTML tag 方式。

Keep the `www` record proxied if using a Cloudflare Single Redirect. Single Redirects require incoming traffic for the hostname to be proxied by Cloudflare.

使用 Cloudflare Single Redirect 时，`www` 的 DNS 记录必须保持 Proxied（已代理）；Single Redirect 需要流量经过 Cloudflare 代理。

## Optional www → apex redirect / 可选的 www → 主域名跳转

To make `aequoai.com` the single public hostname, create one Cloudflare **Single Redirect**. No Worker or Pages Function is needed.

为了统一正式入口为 `aequoai.com`，创建一条 Cloudflare **Single Redirect** 即可，不需要 Worker 或 Pages Function。

In the Cloudflare dashboard:
1. Select the `aequoai.com` zone.
2. Open **Rules → Overview** and select **Create rule → Redirect Rule**.
3. Name the rule `www-to-apex`.
4. Under **When incoming requests match**, select **Custom filter expression** and enter:
   ```
   (http.host eq "www.aequoai.com")
   ```
5. Under the redirect action, select **Dynamic** and enter:
   ```
   concat("https://aequoai.com", http.request.uri.path)
   ```
6. Set status code to `301` and enable **Preserve query string**.
7. Select **Deploy**.

在 Cloudflare 控制台中：
1. 选择 `aequoai.com` 域名区域（Zone）。
2. 打开 **Rules → Overview**，选择 **Create rule → Redirect Rule**。
3. 规则名称填写 `www-to-apex`。
4. 在 **When incoming requests match** 中选择 **Custom filter expression**，填写：
   ```
   (http.host eq "www.aequoai.com")
   ```
5. 跳转动作选择 **Dynamic**，表达式填写：
   ```
   concat("https://aequoai.com", http.request.uri.path)
   ```
6. 状态码设置为 `301`，启用 **Preserve query string**。
7. 点击 **Deploy**。

The rule retains the requested path and, with query-string preservation enabled, the original query parameters. The source hostname's DNS record must be proxied. Cloudflare documents this Single Redirect workflow in its current dashboard guide.

该规则保留访问路径；开启 query-string preservation 后，也会保留原始查询参数。来源主机名的 DNS 记录必须开启代理。Cloudflare 当前控制台指南支持此 Single Redirect 工作流。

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


## Business email / 商务邮箱

The public contact address is `info@aequoai.com`. A Cloudflare Email Routing rule is active and forwards inbound mail for this exact address to the destination mailbox configured by the owner. The catch-all Drop rule is not enabled, so this documentation does not imply that arbitrary addresses at the domain are delivered.

网站公开联系邮箱为 `info@aequoai.com`。该地址的 Cloudflare Email Routing 专属转发规则已启用，会将发给这个地址的邮件转发至账户所有者配置的目标邮箱。Catch-all Drop 规则未启用，因此不代表域名下任意邮箱地址都能收信。

Cloudflare Email Routing handles inbound forwarding only. It does not, by itself, configure a mailbox or authenticated outbound sending as `info@aequoai.com`. Configure a separate sending provider before using the address for outbound business correspondence or automated replies.

Cloudflare Email Routing 仅负责入站转发，本身不会创建可登录邮箱，也不会自动配置以 `info@aequoai.com` 身份认证发信的能力。需要以该地址对外发送商务邮件或自动回复时，应另行配置邮件发送服务。


## Google Search Console verification / Google Search Console 验证

Create a URL-prefix property for `https://aequoai.com/` and choose Google's **HTML tag** method. Copy the token from the tag's `content` attribute and set it as `GOOGLE_SITE_VERIFICATION` under **Settings → Variables and secrets → Production**. Trigger a new Production deployment, confirm the meta tag in the homepage source, then complete verification in Search Console.

在 Search Console 中新增 `https://aequoai.com/` URL-prefix 属性，选择 **HTML tag** 验证方法。复制标签中 `content` 属性的 token，在 Cloudflare Pages 的 **Settings → Variables and secrets → Production** 中设置 `GOOGLE_SITE_VERIFICATION`。触发新的 Production 部署，在首页源代码中确认验证标签后，再回到 Search Console 完成验证。

## AI diagnosis and lead funnel / AI 初诊与线索推送

The optional Pages Functions and required Cloudflare bindings/secrets are documented in DIAGNOSTIC_FUNNEL_SETUP.md. The static Astro build remains independent of the Functions runtime. Set the public Turnstile site key at build time and configure the Turnstile secret, KV namespace binding, model API key, and Resend sender as runtime settings in the Pages project.

在线初诊使用独立的 Cloudflare Pages Functions。静态 Astro 构建不依赖 Functions 运行时；前端 Turnstile 公钥在构建时注入，Turnstile 密钥、KV 绑定、模型 API Key 和 Resend 发件人则在 Pages 项目运行环境中配置。
