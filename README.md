# Aequo — 一合

**Scientific AI Products & Computational Research Services**  
**科研 AI 产品与计算研究服务**

> Tools for research. Computation for discovery.  
> 让科研工具更好用，让计算推动发现。

Aequo (一合) is an independent research technology brand focused on practical scientific AI products, reusable research workflows, computational modelling, and machine-learning-enabled materials research.

一合 Aequo 聚焦科研 AI 产品、可复用科研工作流、理论计算与机器学习研究，服务于化学、材料与环境科学领域。

## Website / 网站

- Official domain / 正式域名: https://aequoai.com
- English: https://aequoai.com/
- 简体中文: https://aequoai.com/zh/
- Cloudflare Pages project: `aequoai` (`aequoai.pages.dev` is the platform deployment hostname)

Both languages have independent, statically generated pages and matching product detail routes. The language switcher keeps visitors on the equivalent page where available.

中英文页面分别静态生成，商品详情一一对应；语言切换会尽量保留当前页面。

## Business lines / 两条业务主线

1. **Scientific AI Products / 科研 AI 产品** — Research Agent Skills, scientific software, and reusable automation workflows. 科研 Agent Skills、软件工具与自动化工作流。
2. **Computational Research Services / 计算研究服务** — First-principles calculations, molecular dynamics, machine-learning interatomic potentials, and data-driven materials research. 第一性原理计算、分子动力学、机器学习原子间势与材料数据建模。

## Tech stack / 技术栈

- Astro 7
- TypeScript
- Tailwind CSS 4 via `@tailwindcss/vite`
- Static output for Cloudflare Pages
- Node.js `22.23.4` (pinned by `.nvmrc`)

## Local development / 本地开发

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. The build runs Astro type checks, generates the static pages, creates the sitemap and then validates canonical URLs, bilingual hreflang, sitemap coverage, and robots directives.

生产构建会依次执行 Astro 检查、静态页面生成、sitemap 生成和 SEO 一致性校验。

## Cloudflare Pages deployment / Cloudflare Pages 部署

The live project is connected to `Tuzhidingdong/scientific-technology-website`:

| Setting | Production value |
|---|---|
| Cloudflare Pages project | `aequoai` |
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node.js | `22.23.4` |
| `SITE_URL` (Production) | `https://aequoai.com` |
| `GOOGLE_SITE_VERIFICATION` (optional, Production) | Google Search Console HTML-tag token |

Set `SITE_URL` only in the Production environment. Leave it unset in Preview builds: pages without a production canonical origin receive `noindex, nofollow`, and their `robots.txt` disallows crawling. This prevents preview deployments from competing with the canonical production domain.

仅在 Production 环境设置 `SITE_URL=https://aequoai.com`。Preview 环境不要设置该变量：预览页面会输出 `noindex, nofollow`，并通过 `robots.txt` 禁止爬取，避免和正式域名竞争索引。

For the optional `www` → apex 301 redirect, create a Cloudflare Single Redirect matching `http.host eq "www.aequoai.com"`, dynamically targeting `concat("https://aequoai.com", http.request.uri.path)`, with status 301 and query-string preservation enabled. The existing `www` DNS record must remain proxied.

## Site configuration / 网站配置

- `src/config/site.ts` — brand, contact channel, navigation.
- `src/data/products.ts` — English product catalogue and product metadata.
- `src/i18n/products.zh.ts` — Chinese product copy.
- `src/data/services.ts` — English service definitions.
- `src/i18n/services.zh.ts` — Chinese service copy.
- `src/i18n/labels.ts` — interface labels and navigation.
- `SITE_URL` — public canonical site URL, supplied at build time.
- `GOOGLE_SITE_VERIFICATION` — optional Search Console HTML-tag token, supplied only in the Cloudflare Pages Production environment.
- `scripts/generate-sitemap.mjs` — sitemap and robots generation.
- `scripts/validate-seo.mjs` — production SEO build gate.

## Content and launch safeguards / 内容与上线规范

- Product pages distinguish open-source, preview, and in-development offerings.
- Prices, payment links, delivery terms, and licence terms are not invented.
- Research case studies and publication claims must be based on verified, permission-cleared materials.
- Contact details and enquiry destinations must be configured before public launch.
- Do not publish credentials, private source files, institutional access cookies, unpublished data, or private repository links.
- Respect each underlying project's actual licence. Do not claim exclusive ownership over permissively licensed open-source code.

- 商品页面明确区分开源、预览及开发中产品。
- 不编造价格、支付链接、交付承诺或授权条款。
- 科研案例和论文成果必须有真实依据，并取得公开展示许可。
- 正式配置商务联系方式和询单入口前，不应暗示表单已经可用。
- 不公开凭据、私有源码、机构访问 Cookie、未发表数据或私有仓库链接。
- 尊重底层项目真实许可证，不将开源代码宣传为独占产品。

## Build verification / 构建验证

GitHub Actions runs `npm run build` on pushes and pull requests to `main`. The same production SEO checks run in Cloudflare Pages when `SITE_URL` is set for Production.

---

© Aequo · 一合. All rights reserved, except where individual product or asset licences state otherwise.


## Search engine indexing / 搜索引擎收录

Verify the `https://aequoai.com/` URL-prefix property in Google Search Console using the HTML-tag method, submit `https://aequoai.com/sitemap.xml`, and import the verified property into Bing Webmaster Tools. The optional `GOOGLE_SITE_VERIFICATION` Production variable injects the verification tag. See [the search engine indexing guide](docs/SEARCH_ENGINE_INDEXING.md).

在 Google Search Console 中使用 HTML 标签验证 `https://aequoai.com/` URL-prefix 属性，提交 `https://aequoai.com/sitemap.xml`，再将已验证属性导入 Bing Webmaster Tools。可选的 Production 环境变量 `GOOGLE_SITE_VERIFICATION` 会自动注入验证标签。详见[搜索引擎收录说明](docs/SEARCH_ENGINE_INDEXING.md)。

## Contact email / 商务联系邮箱

The public contact address is `info@aequoai.com`. Cloudflare Email Routing is configured to forward inbound messages for this address to the mailbox selected by the site owner. This is an inbound forwarding route; sending outbound messages with `info@aequoai.com` as the sender requires a separate SMTP/email-sending provider configuration.

网站公开联系邮箱为 `info@aequoai.com`。Cloudflare Email Routing 已配置将该地址收到的邮件转发至站点所有者指定的邮箱。这是入站邮件转发；若要以 `info@aequoai.com` 作为发件人主动发送邮件，还需要单独配置 SMTP 或邮件发送服务。
