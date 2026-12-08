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

  const supabase = getSupabaseAdmin();
  let resumeUrl = "";
  let savedToDb = false;

  if (supabase && resumeFile) {
    try {
      const safeName = resumeFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `applications/${Date.now()}-${safeName}`;
      const buffer = Buffer.from(await resumeFile.arrayBuffer());
      const { error: upErr } = await supabase.storage
        .from(STORAGE_BUCKETS.careers)
        .upload(storagePath, buffer, {
          contentType: resumeFile.type || "application/pdf",
          upsert: false,
        });
      if (!upErr) {
        const { data: urlData } = supabase.storage
          .from(STORAGE_BUCKETS.careers)
          .getPublicUrl(storagePath);
        resumeUrl = urlData.publicUrl;
      }
    } catch {
      // Continue even if resume upload fails
    }
  }

  if (supabase) {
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
    const to =
      process.env.CAREERS_EMAIL_TO ??
      process.env.APPLICATIONS_EMAIL_TO ??
      "Reachus@tgmath.org";
    const rawFrom = process.env.APPLICATIONS_EMAIL_FROM?.trim();
    const from = rawFrom
      ? rawFrom.includes("@")
        ? rawFrom
        : `${rawFrom} <noreply@tgmath.org>`
      : "TG MATH <noreply@tgmath.org>";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tgmath.org";

    try {
      const { error: mailError } = await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `Job Application Alert — ${jobTitle} (${name})`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <h2>New Job Application</h2>
            <p><strong>Role:</strong> ${escapeHtml(jobTitle)}</p>
            <p><strong>Applicant:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            ${linkedinUrl ? `<p><strong>LinkedIn / Portfolio:</strong> ${escapeHtml(linkedinUrl)}</p>` : ""}
            ${resumeUrl ? `<p><strong>Resume PDF:</strong> <a href="${escapeHtml(resumeUrl)}">Download Resume</a></p>` : ""}
            ${coverNote ? `<p><strong>Cover Note:</strong></p><p style="white-space:pre-wrap;background:#f7f7f7;padding:12px;border-radius:6px;">${escapeHtml(coverNote)}</p>` : ""}
            <p style="margin-top:20px;font-size:13px;color:#555;">
              View all applications in the <a href="${siteUrl}/admin">TG MATH Admin Portal</a>.
            </p>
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
