# Diagnostic funnel setup / 初诊与线索漏斗部署

This feature keeps the public website statically generated. Cloudflare Pages discovers the TypeScript handlers under functions/api/ at deployment time; they are not imported into Astro's static rendering pipeline.

本功能保留静态站点构建方式。Cloudflare Pages 在部署时识别 functions/api/ 下的 TypeScript Functions，不将它们引入 Astro 静态渲染流程。

## Required production configuration / 生产环境必需配置

### 1. Turnstile

Create a Cloudflare Turnstile widget and allow the production hostnames aequoai.com and www.aequoai.com (plus any Preview hostname you intend to test).

- Build-time public variable: PUBLIC_TURNSTILE_SITE_KEY
- Pages Function secret: TURNSTILE_SECRET_KEY

The client uses separate diagnose and lead actions. Each submission requires a fresh token; tokens are validated server-side and cannot be reused. Keep the secret key out of Git and browser bundles.

### 2. KV namespace

Create a Cloudflare Workers KV namespace, then bind it to the Pages project under Settings → Functions → KV namespace bindings:

| Binding name | Namespace |
|---|---|
| DIAGNOSE_KV | The namespace created for the diagnosis funnel |

Configure the binding for both Production and Preview if you want to test both environments. The function stores an anonymised diagnosis snapshot for at most 24 hours and uses short-lived fixed-window counters for rate limiting. A successful lead notification deletes the snapshot immediately.

The KV rate limiter is intentionally lightweight and approximate under concurrent requests. Turnstile is mandatory; consider adding a Cloudflare WAF rate-limiting rule for /api/diagnose and /api/lead as additional edge protection.

### 3. AI provider

Set these as Pages Function runtime variables/secrets:

| Variable | Required | Purpose |
|---|---:|---|
| OPENAI_API_KEY | Yes | API key for an OpenAI-compatible chat-completions endpoint |
| OPENAI_BASE_URL | No | Defaults to https://api.openai.com/v1; override for a compatible provider |
| OPENAI_MODEL | No | Defaults to gpt-4o-mini |

The endpoint uses Chat Completions response_format with a strict JSON Schema. Choose a model/provider that supports Structured Outputs. The server validates the returned object again before saving it.

### 4. Lead email delivery

Create a Resend API key and verify the sender domain/address in Resend. Then configure:

| Variable | Required | Purpose |
|---|---:|---|
| RESEND_API_KEY | Yes | Resend API key |
| RESEND_FROM_EMAIL | Yes | Sender address verified in Resend |
| LEAD_NOTIFICATION_EMAIL | No | Notification destination; defaults to info@aequoai.com |

The message is sent with the visitor's address in reply_to. Cloudflare Email Routing for info@aequoai.com is inbound forwarding only; it does not provide authenticated outbound sending. Do not use an unverified From address.

## Runtime behavior / 运行行为

- /api/diagnose accepts a task track, an anonymised text excerpt (50–12,000 characters), locale, and Turnstile token. It applies a per-IP limit of five requests per hour, validates Turnstile, requests strict structured JSON, validates the schema, and stores the snapshot for 24 hours.
- /api/lead requires a live snapshot, name, email, consent, and a new Turnstile token. It applies a per-IP limit of three lead submissions per hour, sends a formatted lead card containing the original input and AI triage to the configured notification address, then deletes the snapshot.
- Tier 1–3 and the corresponding Basic / Standard / Advanced service bands describe estimated task complexity only. They are not monetary prices or binding quotations.
- The widget warns users not to submit unpublished full manuscripts, confidential datasets, credentials, or identifiable personal information. Submitted text is sent to the configured AI provider. The site owner is responsible for reviewing the provider's data-processing terms and publishing an appropriate privacy notice before production use.
- Missing configuration, unavailable model services, and local Astro preview are handled with an in-page fallback; they do not block static generation.

## Deployment smoke test / 部署后冒烟测试

1. Set the variables/secrets above and bind DIAGNOSE_KV in the Cloudflare Pages Production environment.
2. Deploy the branch to a Preview URL first, with matching Preview variables and a Turnstile hostname entry.
3. Use a synthetic, non-confidential sample text (never an unpublished manuscript or real private data) to run /diagnose/ and confirm the structured diagnosis renders.
4. Submit a test contact and confirm the notification reaches LEAD_NOTIFICATION_EMAIL, includes the original sample and diagnosis snapshot, and supports replying to the visitor's test email.
5. Confirm a repeated use of the same Turnstile token is rejected, and that rate limits return HTTP 429 with Retry-After.
6. Repeat the same smoke test after promoting the configuration to Production.

Do not report the end-to-end loop as live until the Cloudflare bindings/secrets have been configured and this Preview/Production test has actually passed.
