import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { STORAGE_BUCKETS, getSupabaseAdmin } from "@/lib/supabase";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string | undefined) {
  if (!value) return "";
  return `<tr>
    <td style="padding:8px 16px 8px 0;color:#6b7280;font-size:13px;white-space:nowrap;vertical-align:top;">${label}</td>
    <td style="padding:8px 0;font-size:13px;color:#111827;">${value}</td>
  </tr>`;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ source: "fallback", jobApplications: [] });
  }

  const { data, error } = await supabase
    .from("job_applications")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error || !data) {
    return NextResponse.json({
      source: "fallback",
      jobApplications: [],
      warning: error?.message,
    });
  }

  return NextResponse.json({ source: "supabase", jobApplications: data });
}

export async function POST(request: Request) {
  let careerId = "";
  let jobTitle = "";
  let name = "";
  let email = "";
  let phone = "";
  let linkedinUrl = "";
  let coverNote = "";
  let resumeFile: File | null = null;

  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    const fd = await request.formData();
    careerId = String(fd.get("careerId") || "").trim();
    jobTitle = String(fd.get("jobTitle") || "").trim();
    name = String(fd.get("name") || "").trim();
    email = String(fd.get("email") || "").trim();
    phone = String(fd.get("phone") || "").trim();
    linkedinUrl = String(fd.get("linkedinUrl") || "").trim();
    coverNote = String(fd.get("coverNote") || "").trim();
    const file = fd.get("resume");
    if (file instanceof File && file.size > 0) {
      resumeFile = file;
    }
  } else {
    try {
      const body = (await request.json()) as Record<string, unknown>;
      careerId = String(body.careerId || "").trim();
      jobTitle = String(body.jobTitle || "").trim();
      name = String(body.name || "").trim();
      email = String(body.email || "").trim();
      phone = String(body.phone || "").trim();
      linkedinUrl = String(body.linkedinUrl || "").trim();
      coverNote = String(body.coverNote || "").trim();
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }
  }

  if (!jobTitle || !name || !email || !phone) {
    return NextResponse.json(
      { error: "Role, name, email, and phone are required." },
      { status: 400 }
    );
  }

  if (!resumeFile) {
    return NextResponse.json(
      { error: "Resume / CV (PDF) is required." },
      { status: 400 }
    );
  }

  if (
    resumeFile.type !== "application/pdf" &&
    !resumeFile.name.toLowerCase().endsWith(".pdf")
  ) {
    return NextResponse.json(
      { error: "Please upload a valid PDF resume (.pdf)." },
      { status: 400 }
    );
  }

  const resumeBuffer = Buffer.from(await resumeFile.arrayBuffer());
  const supabase = getSupabaseAdmin();
  let resumeUrl = "";
  let savedToDb = false;

  if (supabase) {
    try {
      const safeName = resumeFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `applications/${Date.now()}-${safeName}`;
      const { error: upErr } = await supabase.storage
        .from(STORAGE_BUCKETS.careers)
        .upload(storagePath, resumeBuffer, {
          contentType: "application/pdf",
          upsert: false,
        });
      if (!upErr) {
        const { data: urlData } = supabase.storage
          .from(STORAGE_BUCKETS.careers)
          .getPublicUrl(storagePath);
        resumeUrl = urlData.publicUrl;
      }
    } catch {
      // Continue even if storage upload fails; PDF is still attached to email
    }

    try {
      const { error: dbError } = await supabase.from("job_applications").insert({
        career_id: careerId,
        job_title: jobTitle,
        applicant_name: name,
        applicant_email: email,
        applicant_phone: phone,
        linkedin_url: linkedinUrl,
        resume_url: resumeUrl,
        cover_note: coverNote,
      });
      if (!dbError) {
        savedToDb = true;
      }
    } catch {
      // Continue to send email alert even if DB insert fails
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  let emailSent = false;
  let emailErrorMsg: string | null = null;

  if (apiKey) {
    const resend = new Resend(apiKey);
    const to = process.env.CAREERS_EMAIL_TO ?? "hr@tgmath.org";
    const rawFrom = process.env.APPLICATIONS_EMAIL_FROM?.trim();
    const from = rawFrom
      ? rawFrom.includes("@")
        ? rawFrom
        : `${rawFrom} <noreply@tgmath.org>`
      : "TG MATH <noreply@tgmath.org>";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tgmath.org";
    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    try {
      const { error: mailError } = await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `Job Application Alert — ${jobTitle} (${name})`,
        attachments: [
          {
            filename: resumeFile.name,
            content: resumeBuffer,
          },
        ],
        html: `
          <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#111827;">
            <h2 style="margin-bottom:4px;">New Job Application Received</h2>
            <p style="color:#6b7280;margin-top:0;font-size:13px;">
              Position: <strong>${escapeHtml(jobTitle)}</strong> · Submitted ${escapeHtml(submittedAt)} IST
            </p>

            <table cellpadding="0" cellspacing="0" style="width:100%;border-top:1px solid #e5e7eb;border-bottom:1px solid #e5e7eb;margin:16px 0;padding:8px 0;">
              ${row("Applicant Name", `<strong>${escapeHtml(name)}</strong>`)}
              ${row("Email", `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`)}
              ${row("Phone", `<a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a>`)}
              ${linkedinUrl ? row("LinkedIn / Portfolio", `<a href="${escapeHtml(linkedinUrl)}">${escapeHtml(linkedinUrl)}</a>`) : ""}
              ${row("Resume File", escapeHtml(resumeFile.name))}
              ${resumeUrl ? row("Resume Link", `<a href="${escapeHtml(resumeUrl)}">Download Resume (PDF)</a>`) : ""}
            </table>

            ${
              coverNote
                ? `<div style="margin:16px 0;">
                    <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;margin-bottom:6px;">Cover Note</div>
                    <p style="white-space:pre-wrap;background:#f9fafb;border:1px solid #e5e7eb;padding:12px;border-radius:6px;margin:0;font-size:13px;">${escapeHtml(coverNote)}</p>
                  </div>`
                : ""
            }

            <div style="margin-top:20px;font-size:13px;color:#4b5563;">
              The applicant's Resume PDF is attached to this email${resumeUrl ? " and available via the download link above" : ""}.<br />
              Manage all jobs and applicants in the <a href="${siteUrl}/admin">TG MATH Admin Portal</a>.
            </div>
          </div>
        `,
      });
      if (mailError) {
        emailErrorMsg = mailError.message;
      } else {
        emailSent = true;
      }
    } catch (err) {
      emailErrorMsg = err instanceof Error ? err.message : "Failed to send email alert.";
    }
  } else {
    emailErrorMsg = "RESEND_API_KEY is not configured.";
  }

  if (!savedToDb && !emailSent) {
    return NextResponse.json(
      { error: emailErrorMsg || "Unable to submit job application." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { ok: true, savedToDb, emailSent, emailError: emailErrorMsg },
    { status: 201 }
  );
}
