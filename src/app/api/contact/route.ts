import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { CONTACT_EMAIL } from "@/lib/site";
import {
  buildContactBriefText,
  ContactBriefSchema,
  getBudgetLabel,
  getTimelineLabel,
  resolveScopeSummary,
  type ContactBriefDTO,
} from "@/lib/contact-schema";

const ContactServerEnvSchema = z.object({
  MAILJET_API_KEY: z.string().min(1).optional(),
  MAILJET_SECRET_KEY: z.string().min(1).optional(),
  CONTACT_WEBHOOK_URL: z.string().url().optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  CONTACT_FROM_EMAIL: z.string().email().optional(),
});

function getServerTransportConfig() {
  const parsed = ContactServerEnvSchema.safeParse({
    MAILJET_API_KEY: process.env.MAILJET_API_KEY || undefined,
    MAILJET_SECRET_KEY: process.env.MAILJET_SECRET_KEY || undefined,
    CONTACT_WEBHOOK_URL: process.env.CONTACT_WEBHOOK_URL || undefined,
    RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL || undefined,
  });

  if (!parsed.success) {
    console.error("[api/contact] Invalid contact transport env configuration:", parsed.error.flatten());
    return {};
  }
  return parsed.data;
}

function makeEnvelopeMeta() {
  return {
    timestamp: new Date().toISOString(),
    requestId: `req_${crypto.randomUUID().slice(0, 12)}`,
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildContactBriefHtml(data: ContactBriefDTO, referenceId: string, subject: string): string {
  const scope = resolveScopeSummary({
    service: data.service,
    method: data.method || undefined,
    complexity: data.complexity,
    delivery: data.delivery,
    locale: data.locale,
  });

  const rows: Array<[string, string]> = [
    ["Referans Kodu", referenceId],
    ["Ad Soyad", data.name],
    ["E-posta", data.email],
    ["Şirket / Proje", data.company || "Belirtilmedi"],
    ["Hizmet", scope.serviceTitle],
    ...(scope.methodTitle ? [["Yöntem", scope.methodTitle] as [string, string]] : []),
    ...(scope.complexityTitle ? [["Karmaşıklık", scope.complexityTitle] as [string, string]] : []),
    ...(scope.deliveryTitle ? [["Teslimat", scope.deliveryTitle] as [string, string]] : []),
    ...(scope.estimatedTimeline ? [["Tahmini Süre", scope.estimatedTimeline] as [string, string]] : []),
    ["Bütçe Aralığı", getBudgetLabel(data.budgetRange, data.locale, data.service)],
    ["Hedef Başlangıç", getTimelineLabel(data.timeline, data.locale)],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e4e4e7;color:#71717a;font-size:13px;width:160px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e4e4e7;color:#1c1917;font-size:13px;font-weight:600;vertical-align:top;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${data.locale}">
<body style="margin:0;padding:24px;background:#f9f9f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1c1917;">
  <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 24px;border-bottom:1px solid #e4e4e7;background:#1c1917;color:#f9f9f6;">
      <p style="margin:0;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#a1a1aa;">canpolatkaya.com</p>
      <h1 style="margin:6px 0 0;font-size:18px;font-weight:700;">${escapeHtml(subject)}</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;">
      ${rowsHtml}
    </table>
    <div style="padding:20px 24px;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#71717a;">Proje Detayları</p>
      <div style="padding:14px 16px;background:#f9f9f6;border:1px solid #e4e4e7;border-radius:8px;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  </div>
</body>
</html>`;
}

export async function POST(request: NextRequest) {
  const meta = makeEnvelopeMeta();

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        statusCode: 400,
        error: {
          code: "INVALID_JSON",
          message: "Malformed JSON request body.",
        },
        meta,
      },
      { status: 400 }
    );
  }

  const parsed = ContactBriefSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        statusCode: 422,
        error: {
          code: "VALIDATION_FAILED",
          message: "Payload validation failed.",
          details: parsed.error.issues.map((issue) => ({
            field: issue.path.join(".") || "body",
            issue: issue.message,
          })),
        },
        meta,
      },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // Honeypot field check: discard automated spam without leaking detection rules
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      {
        success: true,
        statusCode: 200,
        data: {
          delivery: "accepted",
          referenceId: meta.requestId,
        },
        meta,
      },
      { status: 200 }
    );
  }

  const { subject, body, mailtoUrl } = buildContactBriefText(data);
  const env = getServerTransportConfig();

  const hasMailjet = Boolean(env.MAILJET_API_KEY && env.MAILJET_SECRET_KEY);
  const hasWebhook = Boolean(env.CONTACT_WEBHOOK_URL);
  const hasResend = Boolean(env.RESEND_API_KEY);

  if (!hasMailjet && !hasWebhook && !hasResend) {
    return NextResponse.json(
      {
        success: true,
        statusCode: 200,
        data: {
          delivery: "mailto_fallback",
          referenceId: meta.requestId,
          subject,
          summaryText: body,
          mailtoUrl,
        },
        meta,
      },
      { status: 200 }
    );
  }

  const deliveryErrors: string[] = [];

  if (env.MAILJET_API_KEY && env.MAILJET_SECRET_KEY) {
    try {
      const basicAuth = Buffer.from(`${env.MAILJET_API_KEY}:${env.MAILJET_SECRET_KEY}`).toString("base64");
      const fromEmail = env.CONTACT_FROM_EMAIL ?? "iletisim@canpolatkaya.com";
      const mailjetRes = await fetch("https://api.mailjet.com/v3.1/send", {
        method: "POST",
        headers: {
          Authorization: `Basic ${basicAuth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Messages: [
            {
              From: {
                Email: fromEmail,
                Name: "Canpolat Kaya | İletişim",
              },
              To: [
                {
                  Email: CONTACT_EMAIL,
                  Name: "Canpolat Kaya",
                },
              ],
              ReplyTo: {
                Email: data.email,
                Name: data.name,
              },
              Subject: subject,
              TextPart: body,
              HTMLPart: buildContactBriefHtml(data, meta.requestId, subject),
              CustomID: meta.requestId,
            },
          ],
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!mailjetRes.ok) {
        const errBody = await mailjetRes.text().catch(() => "");
        console.error("[api/contact] Mailjet API error:", mailjetRes.status, errBody.slice(0, 300));
        deliveryErrors.push(`mailjet_http_${mailjetRes.status}`);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "unknown_mailjet_error";
      console.error("[api/contact] Mailjet delivery failed:", msg);
      deliveryErrors.push("mailjet_unreachable");
    }
  }

  if (env.CONTACT_WEBHOOK_URL) {
    try {
      const webhookRes = await fetch(env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId: meta.requestId,
          subject,
          text: body,
          content: `**${subject}**\n\`\`\`\n${body}\n\`\`\``,
          brief: data,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!webhookRes.ok) {
        deliveryErrors.push(`webhook_http_${webhookRes.status}`);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "unknown_webhook_error";
      console.error("[api/contact] Webhook delivery failed:", msg);
      deliveryErrors.push("webhook_unreachable");
    }
  }

  if (env.RESEND_API_KEY) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL ?? "Portfolio Brief <onboarding@resend.dev>",
          to: [CONTACT_EMAIL],
          reply_to: data.email,
          subject,
          text: body,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!resendRes.ok) {
        deliveryErrors.push(`resend_http_${resendRes.status}`);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "unknown_resend_error";
      console.error("[api/contact] Resend delivery failed:", msg);
      deliveryErrors.push("resend_unreachable");
    }
  }

  const attemptedCount = Number(hasMailjet) + Number(hasWebhook) + Number(hasResend);
  if (deliveryErrors.length >= attemptedCount) {
    return NextResponse.json(
      {
        success: false,
        statusCode: 502,
        error: {
          code: "DELIVERY_UNAVAILABLE",
          message: "Automated delivery transport failed; please use direct email fallback.",
          details: [{ field: "transport", issue: "Upstream notification service unavailable." }],
        },
        meta,
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      statusCode: 201,
      data: {
        delivery: "dispatched",
        referenceId: meta.requestId,
        subject,
        summaryText: body,
        mailtoUrl,
      },
      meta,
    },
    { status: 201 }
  );
}
