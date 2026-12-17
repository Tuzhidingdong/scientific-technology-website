export interface KVNamespace {
  get<T = unknown>(key: string, type?: "text" | "json"): Promise<T | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
}

export interface Env {
  DIAGNOSE_KV?: KVNamespace;
  TURNSTILE_SECRET_KEY?: string;
  OPENAI_API_KEY?: string;
  OPENAI_BASE_URL?: string;
  OPENAI_MODEL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  LEAD_NOTIFICATION_EMAIL?: string;
}

export interface PagesContext {
  request: Request;
  env: Env;
}

export const TRACKS = [
  "research-writing",
  "scientific-computing",
  "data-analysis",
  "agent-workflow",
  "other",
] as const;

export type Track = (typeof TRACKS)[number];

export interface Diagnosis {
  rootCause: string;
  languageRisks: Array<{ excerpt: string; risk: string; revision: string }>;
  selfCheckChecklist: string[];
  complexityTier: 1 | 2 | 3;
  referenceTimeline: string;
  serviceRecommendation: string;
  serviceFit: "self_service" | "guided" | "expert_support";
  confidence: "low" | "medium" | "high";
}

export interface DiagnosisSnapshot {
  text: string;
  track: Track;
  locale: "en" | "zh";
  diagnosis: Diagnosis;
  createdAt: string;
}

export const DIAGNOSIS_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "rootCause",
    "languageRisks",
    "selfCheckChecklist",
    "complexityTier",
    "referenceTimeline",
    "serviceRecommendation",
    "serviceFit",
    "confidence",
  ],
  properties: {
    rootCause: { type: "string" },
    languageRisks: {
      type: "array",
      maxItems: 6,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["excerpt", "risk", "revision"],
        properties: {
          excerpt: { type: "string" },
          risk: { type: "string" },
          revision: { type: "string" },
        },
      },
    },
    selfCheckChecklist: {
      type: "array",
      maxItems: 8,
      items: { type: "string" },
    },
    complexityTier: { type: "integer", enum: [1, 2, 3] },
    referenceTimeline: { type: "string" },
    serviceRecommendation: { type: "string" },
    serviceFit: {
      type: "string",
      enum: ["self_service", "guided", "expert_support"],
    },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
  },
} as const;

export function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extraHeaders,
    },
  });
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isTrack(value: unknown): value is Track {
  return typeof value === "string" && TRACKS.includes(value as Track);
}

export function isDiagnosis(value: unknown): value is Diagnosis {
  if (!isRecord(value)) return false;
  const risks = value.languageRisks;
  const checklist = value.selfCheckChecklist;
  return (
    typeof value.rootCause === "string" &&
    Array.isArray(risks) &&
    risks.length <= 6 &&
    risks.every(
      (item) =>
        isRecord(item) &&
        typeof item.excerpt === "string" &&
        typeof item.risk === "string" &&
        typeof item.revision === "string",
    ) &&
    Array.isArray(checklist) &&
    checklist.length <= 8 &&
    checklist.every((item) => typeof item === "string") &&
    (value.complexityTier === 1 ||
      value.complexityTier === 2 ||
      value.complexityTier === 3) &&
    typeof value.referenceTimeline === "string" &&
    typeof value.serviceRecommendation === "string" &&
    (value.serviceFit === "self_service" ||
      value.serviceFit === "guided" ||
      value.serviceFit === "expert_support") &&
    (value.confidence === "low" ||
      value.confidence === "medium" ||
      value.confidence === "high")
  );
}

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

async function sha256(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((part) => part.toString(16).padStart(2, "0"))
    .join("");
}

export async function consumeRateLimit(
  request: Request,
  env: Env,
  scope: "diagnose" | "lead",
  maximum: number,
  windowSeconds: number,
): Promise<{ allowed: boolean; retryAfter: number }> {
  if (!env.DIAGNOSE_KV) {
    throw new Error("DIAGNOSE_KV is not configured");
  }

  const rawIp =
    request.headers.get("CF-Connecting-IP") ??
    request.headers.get("CF-Ray") ??
    "unknown";
  const ipHash = await sha256(rawIp);
  const nowSeconds = Math.floor(Date.now() / 1000);
  const window = Math.floor(nowSeconds / windowSeconds);
  const key = "rate:" + scope + ":" + ipHash + ":" + window;
  const current = (await env.DIAGNOSE_KV.get<{ count?: number }>(key, "json")) ?? {};
  const count = Number.isFinite(current.count) ? Number(current.count) : 0;
  const retryAfter = Math.max(1, windowSeconds - (nowSeconds % windowSeconds));

  if (count >= maximum) return { allowed: false, retryAfter };

  // KV fixed-window counters are deliberately short-lived and approximate under
  // simultaneous requests; Turnstile and Cloudflare edge rules provide defence in depth.
  await env.DIAGNOSE_KV.put(
    key,
    JSON.stringify({ count: count + 1 }),
    { expirationTtl: windowSeconds + 10 },
  );
  return { allowed: true, retryAfter: 0 };
}

export async function verifyTurnstile(
  request: Request,
  env: Env,
  token: string,
  expectedAction: "diagnose" | "lead",
): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) return false;
  const body = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token,
  });
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) body.set("remoteip", ip);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!response.ok) return false;

  const result: unknown = await response.json();
  if (!isRecord(result) || result.success !== true) return false;
  if (result.action !== expectedAction) return false;
  const hostname = result.hostname;
  if (
    typeof hostname === "string" &&
    hostname !== new URL(request.url).hostname
  ) {
    return false;
  }
  return true;
}

export function tierLabel(tier: 1 | 2 | 3, locale: "en" | "zh"): string {
  if (locale === "zh") {
    return tier === 1
      ? "基础档（单点诊断或标准工具）"
      : tier === 2
        ? "标准档（多步骤分析或定制适配）"
        : "深度档（复杂方法、跨工具集成或专家协作）";
  }
  return tier === 1
    ? "Basic (single-point diagnosis or standard tooling)"
    : tier === 2
      ? "Standard (multi-step analysis or tailored adaptation)"
      : "Advanced (complex methods, integrations, or specialist work)";
}
