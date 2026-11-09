# Aequo — 一合

**Professional Agent Enablement Laboratory**  
**专业智能体赋能实验室**

> **Equip Your Agents. Expand Your Expertise.**  
> 赋能你的智能体，延展你的专业能力。

Aequo turns scientific knowledge, professional methods, computational tools, and engineering experience into capabilities that people and organisations can equip their own AI agents with.

一合致力于将科学知识、专业方法、计算工具与工程经验工程化，帮助个人和组织构建属于自己的专业智能体。核心理念是**授人以渔**：传递方法和可复用能力，而不只是提供一次性的答案或工作成果。

Aequo's ambition is to help agents develop the working capabilities of scientists and engineers—from problem discovery and scientific investigation to problem solving and research translation. Users can adopt one focused capability or connect several; they are not required to purchase an entire workflow.

## Website / 网站

- Official domain / 正式域名: https://aequoai.com
- English: https://aequoai.com/
- 简体中文: https://aequoai.com/zh/
- Cloudflare Pages project: aequoai (aequoai.pages.dev is the platform deployment hostname)

Both languages have independently generated static pages and matching routes. The language switcher keeps visitors on the equivalent page where available.

## Brand platform / 品牌平台

The brand positioning, philosophy, capability model, website architecture, language, and truthfulness rules are documented in [Aequo Brand Platform 1.0](docs/AEQUO_BRAND_PLATFORM_1.0.md).

### The professional journey / 专业工作过程

1. **Problem discovery / 发现问题** — understand needs, survey knowledge, identify gaps, frame researchable questions.
2. **Scientific investigation / 研究问题** — apply suitable theories, experiments, calculations, models, and evidence.
3. **Problem solving / 解决问题** — design, evaluate, and optimise materials, methods, algorithms, and processes.
4. **Research translation / 成果转化** — develop papers, patents, software, technical outputs, products, and industrial pathways.

The journey is connected and iterative. Users can engage an Agent at any stage and choose the scope they actually need.

### Agent enablement / 智能体赋能

Aequo helps users equip their own agents through five practical foundations:

- Domain knowledge and technical context.
- Professional methods, Skills, and decision rules.
- Tools, software integration, and execution.
- Workflow design and Agent orchestration.
- Validation, provenance, quality control, and human review.

### Website structure / 网站结构

- **Expertise / 专业能力** — the professional journey, scientific and engineering methods, multiscale computation, and industrial knowledge.
- **Agent Enablement / 智能体赋能** — how capabilities are encoded and integrated into a user's own Agent environment.
- **Products / 产品与框架** — actual software, workflows, and development frameworks with clear readiness labels.
- **Applications / 应用实践** — examples of tasks that appropriately equipped agents may support.
- **Collaboration / 合作方式** — adopt existing assets, co-build a capability, or engage scoped specialist support.

Aequo is not presented as a closed one-click platform or primarily as a contract-research provider. Specialist research and engineering work can be discussed as an optional collaboration route.

## Current product and project assets / 当前产品与项目资产

1. **Research Literature Pipeline / 科研文献处理工作流** — a preview workflow based on the public chem-literature project. It discovers and screens literature, handles supported and user-authorised source acquisition, pairs MAIN/SI files, and produces research_corpus_paired.csv with per-paper preprocessing packages.
2. **Scientific Result Extraction / 科研结果特征提取** — the Feature_create project, currently in development. It is designed to consume the pre-parsed corpus and preprocessing packages, not to parse the PDFs again.
3. **Scientific Computing Toolkit / 科学计算工具箱** — the public MIT-licensed chem-scitoolkit Python toolkit. It provides selected scientific analysis, spectroscopy, electrochemistry, simulation helper, trajectory, and plotting utilities. It is not a hosted compute service or a replacement for external simulation engines.
4. **Manuscript Project Workflow / 科研论文项目工作流** — SMAF, a private development framework. It is not a public self-service download or a production-validated autonomous manuscript system.

These assets have different purposes, maturity levels, licences, and integration requirements. They are not one integrated application, and not all are packaged as install-and-run Agent plugins. A specific Agent integration may require adaptation, configuration, tool wrappers, and validation in the user's environment.

## Technology stack / 技术栈

- Astro 7
- TypeScript
- Tailwind CSS 4 via @tailwindcss/vite
- Static output for Cloudflare Pages
- Node.js 22.23.4 (pinned by .nvmrc)

## Local development / 本地开发

Run npm install and npm run dev to start the local development server.

Production verification:

- npm run check — Astro and TypeScript checks.
- npm run build — Astro checks, static generation, sitemap generation, and SEO validation.
- npm run preview — preview the generated static site.

The production site is generated in dist/.

## Cloudflare Pages deployment / Cloudflare Pages 部署

The project is connected to Tuzhidingdong/scientific-technology-website.

| Setting | Production value |
|---|---|
| Cloudflare Pages project | aequoai |
| Production branch | main |
| Framework preset | Astro |
| Build command | npm run build |
| Build output directory | dist |
| Root directory | / |
| Node.js | 22.23.4 |
| SITE_URL (Production) | https://aequoai.com |
| GOOGLE_SITE_VERIFICATION (optional, Production) | Google Search Console HTML-tag token |

Set SITE_URL only in the Production environment. Leave it unset in Preview builds: pages without a production canonical origin receive noindex, nofollow, and preview robots.txt disallows crawling.

For the existing www → apex 301 redirect, the Cloudflare Single Redirect matches the www hostname and dynamically targets the apex hostname while preserving the path and query string.

## Site configuration / 网站配置

- src/config/site.ts — brand identity, contact channel, navigation.
- src/i18n/labels.ts — bilingual navigation and interface labels.
- src/data/products.ts — English product catalogue and product metadata.
- src/i18n/products.zh.ts — Chinese product copy.
- src/layouts/BaseLayout.astro — SEO metadata, canonical URLs, bilingual hreflang, and shared page structure.
- src/pages/enablement/ — Agent Enablement pages.
- src/pages/applications/ — application pages.
- src/pages/technology/ — professional expertise pages.
- src/pages/services/ — collaboration model pages.
- scripts/generate-sitemap.mjs — sitemap and robots generation.
- scripts/validate-seo.mjs — production SEO build gate.

## Content and launch safeguards / 内容与上线规范

- Product pages distinguish open-source, preview, private, and in-development offerings.
- Do not imply that every project is an installable Agent plugin or already integrated into one platform.
- Do not portray the long-term vision as completed autonomous capability.
- Research case studies and publication claims require real evidence and permission to publish.
- Do not publish credentials, institutional access cookies, unpublished data, private source files, or private repository links.
- Respect each underlying project's actual licence. Do not claim exclusive ownership over permissively licensed open-source code.
- State external software, licence, hardware, data, and institutional-access requirements where relevant.
- Prices, payment links, delivery terms, and licence terms are not invented.

## Build verification / 构建验证

GitHub Actions runs npm run build on pushes and pull requests to main. The same production SEO checks run in Cloudflare Pages when SITE_URL is set for Production.

## Search engine indexing / 搜索引擎收录

The Google Search Console property https://aequoai.com/ has been verified and the sitemap submitted. Bing Webmaster Tools imported the property and discovered the sitemap. See [the search engine indexing guide](docs/SEARCH_ENGINE_INDEXING.md) for the recorded setup.

## Contact / 联系

The public contact address is info@aequoai.com. Cloudflare Email Routing forwards inbound messages to the mailbox selected by the site owner. This is an inbound forwarding route; sending outbound messages with info@aequoai.com as the sender requires a separate SMTP/email-sending provider configuration.

---

© Aequo · 一合. All rights reserved, except where individual product or asset licences state otherwise.
