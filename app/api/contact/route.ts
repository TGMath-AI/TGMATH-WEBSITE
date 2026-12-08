import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ source: "fallback", enquiries: [] });
  }

  const { data, error } = await supabase
    .from("contact_enquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error || !data) {
    return NextResponse.json({ source: "fallback", enquiries: [], warning: error?.message });
  }

  return NextResponse.json({ source: "supabase", enquiries: data });
}

export async function POST(request: Request) {
  let body: {
    name?: string;
    email?: string;
    organization?: string;
    topic?: string;
    message?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const organization = body.organization?.trim() || "";
  const topic = body.topic?.trim() || "General Enquiry";
  const message = body.message.trim();

  const supabase = getSupabaseAdmin();
  let savedToDb = false;

  if (supabase) {
    const { error: dbError } = await supabase.from("contact_enquiries").insert({
      name,
      email,
      organization,
      topic,
      message,
    });

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }
    savedToDb = true;
  }

  const apiKey = process.env.RESEND_API_KEY;
  let emailSent = false;

  if (apiKey) {
    const resend = new Resend(apiKey);
    const to =
      process.env.CONTACT_EMAIL_TO ??
      process.env.APPLICATIONS_EMAIL_TO ??
      "Reachus@tgmath.org";
    const from =
      process.env.APPLICATIONS_EMAIL_FROM ?? "TG MATH <noreply@tgmath.org>";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tgmath.org";

    try {
      const { error: mailError } = await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `New Contact Enquiry (${topic}) — ${name}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <h2>New Contact Us Submission</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            ${organization ? `<p><strong>Organization:</strong> ${escapeHtml(organization)}</p>` : ""}
            <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space:pre-wrap;background:#f7f7f7;padding:12px;border-radius:6px;">${escapeHtml(message)}</p>
            <p style="margin-top:20px;font-size:13px;color:#555;">
              View all enquiries in the <a href="${siteUrl}/admin">TG MATH Admin Portal</a>.
            </p>
          </div>
        `,
      });
      if (!mailError) {
        emailSent = true;
      }
    } catch {
      // Email failure should not fail DB persistence if savedToDb is true
    }
  }

  if (!savedToDb && !emailSent) {
    return NextResponse.json(
      { error: "Neither database nor email service is configured." },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, savedToDb, emailSent }, { status: 201 });
}
