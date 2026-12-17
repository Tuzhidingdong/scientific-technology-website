# Aequo — 一合

**Professional Agent Enablement Laboratory**  
**专业智能体赋能实验室**

> **Equip Your Agents. Expand Your Expertise.**  
> 赋能你的智能体，延展你的专业能力。

Aequo turns scientific knowledge, professional methods, computational tools, and engineering experience into capabilities that people and organisations can equip their own AI agents with.

一合致力于将科学知识、专业方法、计算工具与工程经验工程化，帮助个人和组织构建属于自己的专业智能体。核心理念是**授人以渔**：传递方法和可复用能力，而不只是提供一次性的答案或工作成果。

Aequo 的目标是让 Agent 逐步具备科学家与工程师的专业工作能力——从发现问题、研究问题，到解决问题和成果转化。用户可以选择单项能力，也可以按需连接多项能力，无须购买完整流程。

## Website / 网站

- Official domain / 正式域名: https://aequoai.com
- English: https://aequoai.com/
- 简体中文: https://aequoai.com/zh/
- Cloudflare Pages project: `aequoai` (`aequoai.pages.dev` is the platform deployment hostname)

中英文页面分别静态生成，并尽量在语言切换时保留当前页面路径。

## Brand platform / 品牌平台

品牌定位、哲学、能力体系、网站架构、品牌语言与宣传边界详见 [Aequo Brand Platform 1.0](docs/AEQUO_BRAND_PLATFORM_1.0.md)。

### The professional journey / 专业工作过程

1. **Problem discovery / 发现问题** — 理解需求，调研已有知识，识别研究空白，凝练可研究的问题。
2. **Scientific investigation / 研究问题** — 选择合适的理论、实验、计算、模型与证据。
3. **Problem solving / 解决问题** — 设计、评估和优化材料、方法、算法与过程。
4. **Research translation / 成果转化** — 形成论文、专利、软件、技术成果、产品和产业化路径。

这是相互关联、持续迭代的过程。用户可以让 Agent 参与其中任何阶段，并自主决定需要的工作范围。

### Agent enablement / 智能体赋能

Aequo 通过五个基础方面帮助用户建设自己的 Agent：

- 领域知识与专业上下文。
- 专业方法、Skills 和决策规则。
- 工具、软件集成与执行能力。
- 工作流设计与 Agent 协作编排。
- 验证、来源追溯、质量控制与人工审查。

### Website structure / 网站结构

- **Expertise / 专业能力** — 完整专业工作过程、科学与工程方法、多尺度计算和工业知识。
- **Agent Enablement / 智能体赋能** — 如何将能力构建并集成到用户自己的 Agent 环境。
- **Products / 产品与框架** — 真实软件、工作流和开发框架，明确标注成熟度。
- **Applications / 应用实践** — 适当装备后的 Agent 可以参与的任务示例。
- **Collaboration / 合作方式** — 采用现有资产、共同构建能力，或寻求范围明确的专家支持。

Aequo 不以封闭的一键式平台或传统科研外包作为品牌核心。直接科研与工程工作可以作为可选合作方式。

## Current product and project assets / 当前产品与项目资产

1. **Research Literature Pipeline / 科研文献处理工作流** — 基于公开 chem-literature 项目的预览工作流。它发现和筛选文献，处理受支持且经用户授权的源文件获取，配对 MAIN/SI，并生成 research_corpus_paired.csv 和逐篇预处理包。
2. **Scientific Result Extraction / 科研结果特征提取** — Feature_create 项目，目前处于开发阶段。它设计为消费已经解析的语料和预处理包，而不是重新解析 PDF。
3. **Scientific Computing Toolkit / 科学计算工具箱** — 公开的 MIT 许可 chem-scitoolkit Python 工具包，提供部分科学分析、光谱、电化学、模拟辅助、轨迹和绘图工具。它不是托管计算服务，也不替代外部计算引擎。
4. **Manuscript Project Workflow / 科研论文项目工作流** — SMAF，私有开发框架，不是公开自助下载产品，也不是经过生产验证的自主论文系统。

这些资产的用途、成熟度、许可证和集成要求各不相同。它们不是一个已经集成的一体化应用，也并非全部封装为即装即用的 Agent 插件。具体集成可能需要依据用户环境进行适配、配置、工具封装和验证。

## Technology stack / 技术栈

- Astro 7
- TypeScript
- Tailwind CSS 4 via `@tailwindcss/vite`
- Cloudflare Pages static output
- Node.js `22.23.4` (pinned by `.nvmrc`)

## Local development / 本地开发

~~~bash
npm install
npm run dev
~~~

Production checks:

~~~bash
npm run check
npm run build
npm run preview
~~~

`npm run build` executes Astro checks, static generation, sitemap generation, SEO validation, and the internal-link integrity check. The generated site is in `dist/`.

## Cloudflare Pages deployment / Cloudflare Pages 部署

The project is connected to `Tuzhidingdong/scientific-technology-website`.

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

仅在 Production 环境设置 `SITE_URL=https://aequoai.com`。Preview 环境不要设置该变量：预览页面会输出 `noindex, nofollow`，并通过 `robots.txt` 禁止爬取，避免和正式域名竞争索引。

The existing `www` → apex 301 redirect is a Cloudflare Single Redirect matching `http.host eq "www.aequoai.com"`, dynamically targeting `concat("https://aequoai.com", http.request.uri.path)`, using status 301 and preserving the query string. The www DNS record must remain proxied.

## Site configuration / 网站配置

- `src/config/site.ts` — brand identity, contact channel, and navigation.
- `src/i18n/labels.ts` — bilingual navigation and interface labels.
- `src/data/products.ts` — English product catalogue and metadata.
- `src/i18n/products.zh.ts` — Chinese product copy.
- `src/layouts/BaseLayout.astro` — SEO metadata, canonical URLs, bilingual hreflang, shared page structure, and automatic diagnostic insertion on guide/service detail routes.
- `src/components/DiagnosticWidget.astro` — bilingual free-diagnosis and lead-capture widget, including URL-based task-track preselection.
- `src/content.config.ts` and `src/content/guides/{en,zh}/` — bilingual Astro Content Collections, paired by `routeSlug`, with structured FAQs, keywords, references, and related-guide relationships.
- `src/components/GuideDetail.astro` and `GuideIndex.astro` — shared technical guide detail and index layouts.
- `functions/api/diagnose.ts` and `functions/api/lead.ts` — Cloudflare Pages Functions for Turnstile-protected AI triage and email lead delivery.
- `src/pages/enablement/` — Agent Enablement pages.
- `src/pages/applications/` — application pages.
- `src/pages/technology/` — professional expertise pages.
- `src/pages/services/` — collaboration model pages.
- `scripts/generate-sitemap.mjs` — sitemap and robots generation.
- `scripts/validate-seo.mjs` — SEO build gate.
- `scripts/validate-internal-links.mjs` — internal-link integrity check.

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

GitHub Actions runs `npm run build` on pushes and pull requests to `main`. The same production SEO checks run in Cloudflare Pages when `SITE_URL` is set for Production.

## Search engine indexing / 搜索引擎收录

Google Search Console property `https://aequoai.com/` has been verified and the sitemap submitted. Bing Webmaster Tools imported the property and discovered the sitemap. See [the search engine indexing guide](docs/SEARCH_ENGINE_INDEXING.md).

## Contact / 联系

The public contact address is `info@aequoai.com`. Cloudflare Email Routing forwards inbound messages to the mailbox selected by the site owner. This is an inbound forwarding route; outbound send-as requires a separate SMTP/email-sending provider configuration.

---

© Aequo · 一合. All rights reserved, except where individual product or asset licences state otherwise.


## Free AI diagnosis and lead funnel / 免费 AI 初诊与线索转化

The bilingual /diagnose/ and /zh/diagnose/ pages provide a first-pass AI assessment. The reusable widget is embedded on the collaboration and contact pages, and BaseLayout automatically appends it to /guides/<slug>/, /services/<slug>/, /insights/<slug>/, and /articles/<slug>/ detail routes. Diagnostic links may preselect a task track with the `track` query parameter.

The Pages Functions require Cloudflare Turnstile, a DIAGNOSE_KV KV binding, an OpenAI-compatible chat-completions API key, and Resend for outbound lead notifications. Configure these before enabling production traffic; see docs/DIAGNOSTIC_FUNNEL_SETUP.md. The original anonymised text is temporarily stored for up to 24 hours to connect the diagnosis to an optional enquiry. Complexity tiers are triage bands, not monetary quotes.
