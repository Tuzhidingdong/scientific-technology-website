import {
  consumeRateLimit,
  isSameOrigin,
  isRecord,
  jsonResponse,
  tierLabel,
  verifyTurnstile,
  type DiagnosisSnapshot,
  type PagesContext,
} from "../_lib/diagnostics";

const OWNER_EMAIL = "info@aequoai.com";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 8_192) return jsonResponse({ error: "request_too_large" }, 413);

  if (!isSameOrigin(request)) {
    return jsonResponse({ error: "origin_not_allowed" }, 403);
  }
  if (
    !env.DIAGNOSE_KV ||
    !env.TURNSTILE_SECRET_KEY ||
    !env.RESEND_API_KEY ||
    !env.RESEND_FROM_EMAIL
  ) {
    return jsonResponse({ error: "lead_delivery_unavailable" }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "invalid_json" }, 400);
  }
  if (!isRecord(body)) return jsonResponse({ error: "invalid_request" }, 400);

  const snapshotId = typeof body.snapshotId === "string" ? body.snapshotId : "";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 254) : "";
  const organization =
    typeof body.organization === "string" ? body.organization.trim().slice(0, 140) : "";
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 1200) : "";
  const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";

  if (
    !/^[0-9a-f-]{36}$/i.test(snapshotId) ||
    name.length < 1 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    body.consent !== true ||
    !token ||
    token.length > 2048
  ) {
    return jsonResponse({ error: "invalid_lead_input" }, 400);
  }

  try {
    const limit = await consumeRateLimit(request, env, "lead", 3, 3600);
    if (!limit.allowed) {
      return jsonResponse(
        { error: "rate_limited" },
        429,
        { "retry-after": String(limit.retryAfter) },
      );
    }

    const verified = await verifyTurnstile(request, env, token, "lead");
    if (!verified) return jsonResponse({ error: "turnstile_failed" }, 403);

    const snapshot = await env.DIAGNOSE_KV.get<DiagnosisSnapshot>(
      "snapshot:" + snapshotId,
      "json",
    );
    if (!snapshot) return jsonResponse({ error: "diagnosis_snapshot_expired" }, 410);

    const locale = snapshot.locale === "zh" ? "zh" : "en";
    const diagnosis = snapshot.diagnosis;
    const band = tierLabel(diagnosis.complexityTier, locale);
    const trackLabels: Record<string, string> = {
      "research-writing": "Research writing / 论文与科研表达",
      "scientific-computing": "Scientific computing / 科学计算",
      "data-analysis": "Data analysis / 数据分析",
      "agent-workflow": "Agent workflows / 智能体工作流",
      other: "Other / 其他",
    };
    const riskRows = diagnosis.languageRisks
      .map(
        (risk, index) =>
          "<li><strong>Risk " + (index + 1) + ":</strong> " +
          escapeHtml(risk.risk) + "<br/><strong>Excerpt:</strong> " +
          escapeHtml(risk.excerpt) + "<br/><strong>Suggested revision:</strong> " +
          escapeHtml(risk.revision) + "</li>",
      )
      .join("");
    const checklist = diagnosis.selfCheckChecklist
      .map((item) => "<li>" + escapeHtml(item) + "</li>")
      .join("");
    const textBody = [
      "NEW AEQUO DIAGNOSTIC LEAD",
      "================================",
      "Name: " + name,
      "Email: " + email,
      "Organisation: " + (organization || "Not supplied"),
      "Task track: " + (trackLabels[snapshot.track] ?? snapshot.track),
      "Indicative service band: " + band,
      "Complexity: Tier " + diagnosis.complexityTier,
      "Confidence: " + diagnosis.confidence,
      "Reference timeline: " + diagnosis.referenceTimeline,
      "",
      "USER'S ORIGINAL INPUT",
      "--------------------------------",
      snapshot.text,
      "",
      "AI INITIAL DIAGNOSIS",
      "--------------------------------",
      "Root cause: " + diagnosis.rootCause,
      "Language risks: " + diagnosis.languageRisks.map((risk) => risk.risk).join(" | "),
      "Self-check: " + diagnosis.selfCheckChecklist.join(" | "),
      "Service recommendation: " + diagnosis.serviceRecommendation,
      "Service fit: " + diagnosis.serviceFit,
      "",
      "USER'S NOTE",
      "--------------------------------",
      note || "Not supplied",
      "",
      "This service band is a complexity-based triage hint, not a price quote.",
      "Snapshot created: " + snapshot.createdAt,
    ].join("\n");

    const html = [
      "<div style=\"font-family:Arial,sans-serif;color:#1d3142;line-height:1.6\">",
      "<h2>New Aequo diagnostic lead</h2>",
      "<p><strong>Name:</strong> " + escapeHtml(name) +
        "<br/><strong>Email:</strong> <a href=\"mailto:" + escapeHtml(email) + "\">" +
        escapeHtml(email) + "</a>" +
        "<br/><strong>Organisation:</strong> " + escapeHtml(organization || "Not supplied") +
        "<br/><strong>Task:</strong> " + escapeHtml(trackLabels[snapshot.track] ?? snapshot.track) +
        "<br/><strong>Indicative service band:</strong> " + escapeHtml(band) +
        "<br/><strong>Complexity:</strong> Tier " + diagnosis.complexityTier +
        "<br/><strong>Confidence:</strong> " + escapeHtml(diagnosis.confidence) +
        "<br/><strong>Reference timeline:</strong> " + escapeHtml(diagnosis.referenceTimeline) +
        "</p>",
      "<h3>Original user input</h3><pre style=\"white-space:pre-wrap;background:#f4f7f8;padding:14px;border-radius:8px\">" +
        escapeHtml(snapshot.text) + "</pre>",
      "<h3>AI initial diagnosis</h3><p>" + escapeHtml(diagnosis.rootCause) + "</p>",
      "<h4>Language and communication risks</h4><ol>" + riskRows + "</ol>",
      "<h4>Self-check list</h4><ul>" + checklist + "</ul>",
      "<p><strong>Service recommendation:</strong> " +
        escapeHtml(diagnosis.serviceRecommendation) +
        "<br/><strong>Service fit:</strong> " + escapeHtml(diagnosis.serviceFit) + "</p>",
      "<h3>User's note</h3><p>" + escapeHtml(note || "Not supplied") + "</p>",
      "<p style=\"color:#687d8e;font-size:12px\">Complexity-based service band only; this is not a price quote. Snapshot time: " +
        escapeHtml(snapshot.createdAt) + "</p>",
      "</div>",
    ].join("");

    const mailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: "Bearer " + env.RESEND_API_KEY,
        "content-type": "application/json",
        "Idempotency-Key": "aequo-diagnostic-lead/" + snapshotId,
      },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL,
        to: [env.LEAD_NOTIFICATION_EMAIL ?? OWNER_EMAIL],
        reply_to: email,
        subject: "[Aequo lead] Tier " + diagnosis.complexityTier + " · " + name,
        text: textBody,
        html,
      }),
    });

    if (!mailResponse.ok) {
      return jsonResponse({ error: "lead_delivery_failed" }, 502);
    }

    await env.DIAGNOSE_KV.delete("snapshot:" + snapshotId);
    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse({ error: "lead_delivery_unavailable" }, 503);
  }
}
