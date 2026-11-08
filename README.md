# Aequo — 一合

**Scientific AI Products & Computational Research Services**  
**科研 AI 产品与计算研究服务**

> Tools for research. Computation for discovery.  
> 让科研工具更好用，让计算推动发现。

Aequo (一合) is an independent research technology brand focused on practical scientific AI products, reusable research workflows, computational modelling, and machine-learning-enabled materials research.

一合 Aequo 聚焦科研 AI 产品、可复用科研工作流、理论计算与机器学习研究，服务于化学、材料与环境科学领域。

## Website / 网站

- English: `/`
- 简体中文: `/zh/`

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
- Node.js `22.23.4` or newer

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

The production site is generated in `dist/`.

When `SITE_URL` is configured, the post-build script creates `dist/sitemap.xml` with English/Chinese alternate-language links and adds its URL to `robots.txt`. Without a confirmed public URL, sitemap generation is intentionally skipped rather than publishing placeholder URLs.

配置 `SITE_URL` 后，构建脚本会自动生成包含中英文 alternate link 的 sitemap，并将地址写入 `robots.txt`。尚未确认正式域名前，不会发布虚假的站点地址。

## Cloudflare Pages deployment / Cloudflare Pages 部署

See [docs/DEPLOYMENT_CLOUDFLARE_PAGES.md](docs/DEPLOYMENT_CLOUDFLARE_PAGES.md) for the step-by-step bilingual setup.

Dashboard build settings:

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION=22.23.4` |
| Environment variable | `SITE_URL=https://your-confirmed-domain` |

Keep `SITE_URL` unset until the Pages URL or custom domain is confirmed. After adding a custom domain, set `SITE_URL` to the canonical HTTPS origin and trigger a new deployment.

## Site configuration / 网站配置

- `src/config/site.ts` — brand, contact channel, navigation.
- `src/data/products.ts` — English product catalogue and product metadata.
- `src/i18n/products.zh.ts` — Chinese product copy.
- `src/data/services.ts` — English service definitions.
- `src/i18n/services.zh.ts` — Chinese service copy.
- `src/i18n/labels.ts` — interface labels and navigation.
- `SITE_URL` — public canonical site URL, supplied at build time.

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
- 正式上线前必须配置商务联系方式和询单入口。
- 不公开凭据、私有源码、机构访问 Cookie、未发表数据或私有仓库链接。
- 尊重底层项目真实许可证，不将开源代码宣传为独占产品。

## Build verification / 构建验证

GitHub Actions runs `npm run build` on pushes and pull requests to `main`.

---

© Aequo · 一合. All rights reserved, except where individual product or asset licences state otherwise.
