import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface LeadPayload {
  intent: "general" | "book-call";
  name: string;
  email: string;
  businessType: string;
  budgetRange: string;
  message: string;
}

const LEAD_EMAIL = process.env.LEAD_TO_EMAIL || "khanomer679@gmail.com";
const WHATSAPP_NUMBER = "+923365800429";

function normalize(input: unknown): string {
  return typeof input === "string" ? input.trim() : "";
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendWithRetry(
  transporter: nodemailer.Transporter,
  mailOptions: nodemailer.SendMailOptions,
  maxAttempts = 3
) {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await transporter.sendMail(mailOptions);
      return;
    } catch (error) {
      lastError = error;
      if (attempt < maxAttempts) {
        await sleep(350 * attempt);
      }
    }
  }

  throw lastError;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LeadPayload>;

    const payload: LeadPayload = {
      intent: body.intent === "book-call" ? "book-call" : "general",
      name: normalize(body.name),
      email: normalize(body.email),
      businessType: normalize(body.businessType),
      budgetRange: normalize(body.budgetRange),
      message: normalize(body.message),
    };

    if (!payload.name || !payload.email || !payload.message) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || "465");
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpSecure = process.env.SMTP_SECURE !== "false";

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          ok: false,
          error: "Mail transport is not configured.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      pool: true,
      maxConnections: 2,
      maxMessages: 100,
    });

    const leadSummary = [
      `Intent: ${payload.intent === "book-call" ? "Book a Call" : "General Contact"}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Business Type: ${payload.businessType || "Not specified"}`,
      `Budget Range: ${payload.budgetRange || "Not specified"}`,
      "",
      "Message:",
      payload.message,
      "",
      `Submitted: ${new Date().toISOString()}`,
      `Preferred WhatsApp: ${WHATSAPP_NUMBER}`,
    ].join("\n");

    const subject =
      payload.intent === "book-call"
        ? "New Book a Call Request"
        : "New Contact Request";

    await sendWithRetry(
      transporter,
      {
        from: process.env.LEAD_FROM_EMAIL || smtpUser,
        to: LEAD_EMAIL,
        replyTo: payload.email,
        subject,
        text: leadSummary,
        html: `
          <h2 style="margin:0 0 12px;">${subject}</h2>
          <p><strong>Intent:</strong> ${payload.intent === "book-call" ? "Book a Call" : "General Contact"}</p>
          <p><strong>Name:</strong> ${payload.name}</p>
          <p><strong>Email:</strong> ${payload.email}</p>
          <p><strong>Business Type:</strong> ${payload.businessType || "Not specified"}</p>
          <p><strong>Budget Range:</strong> ${payload.budgetRange || "Not specified"}</p>
          <p><strong>Message:</strong><br/>${payload.message.replace(/\n/g, "<br/>")}</p>
          <hr style="margin: 16px 0;" />
          <p style="font-size:12px;color:#666;">Submitted: ${new Date().toISOString()}</p>
          <p style="font-size:12px;color:#666;">Preferred WhatsApp: ${WHATSAPP_NUMBER}</p>
        `,
      },
      3
    );

    const whatsappWebhook = process.env.WHATSAPP_WEBHOOK_URL;
    if (whatsappWebhook) {
      await fetch(whatsappWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "vylo-studio-about-contact",
          submittedAt: new Date().toISOString(),
          destination: WHATSAPP_NUMBER,
          ...payload,
        }),
        cache: "no-store",
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit right now." },
      { status: 500 }
    );
  }
}
