import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getSupabaseAdmin } from "@/lib/supabase";

type ApplicationPayload = {
  program: string;
  founderFirstName: string;
  founderLastName: string;
  founderEmail: string;
  founderPhone: string;
  founderLinkedIn: string;

  startupName: string;
  startupWebsite: string;
  startupDescription: string;
  hqCity: string;
  incorporated: string;
  pitchDeck: string;

  productName: string;
  productDescription: string;
  coreTechnology: string;
  technology: string[];
  trl: number;
  testReport: string;
  hasIp: string;

  firstTimeFounder: string;
  accomplishments: string;
  numFounders: string;
  teamSize: string;

  sector: string;
  idealCustomer: string;
  useCases: string;
  businessModel: string[];
  numCustomers: string;
  marqueeCustomers: string;
  mrr: string;
  annualRevenue: string;

  raisedFunding: string;
};

const requiredFields: (keyof ApplicationPayload)[] = [
  "founderFirstName",
  "founderEmail",
  "founderPhone",
  "startupName",
  "startupDescription",
];

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string | number | string[] | undefined) {
  const display = Array.isArray(value) ? value.join(", ") : value;
  if (display === undefined || display === "") return "";
  return `<tr><td style="padding:6px 16px 6px 0;color:#6b6b6b;font-size:13px;white-space:nowrap;vertical-align:top;">${label}</td><td style="padding:6px 0;font-size:13px;">${escapeHtml(String(display))}</td></tr>`;
}

function buildEmailHtml(data: ApplicationPayload) {
  return `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;">
      <h2 style="margin-bottom:4px;">New MATH application: ${escapeHtml(data.startupName)}</h2>
      <p style="color:#6b6b6b;margin-top:0;font-size:13px;">Program: ${escapeHtml(data.program)}</p>

      <h3 style="margin-bottom:4px;">Founder</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Name", `${data.founderFirstName} ${data.founderLastName}`.trim())}
        ${row("Email", data.founderEmail)}
        ${row("Phone", data.founderPhone)}
        ${row("LinkedIn", data.founderLinkedIn)}
      </table>

      <h3 style="margin-bottom:4px;">Startup</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Website", data.startupWebsite)}
        ${row("Description", data.startupDescription)}
        ${row("HQ City", data.hqCity)}
        ${row("Incorporated", data.incorporated)}
        ${row("Pitch deck", data.pitchDeck)}
      </table>

      <h3 style="margin-bottom:4px;">Product</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Product name", data.productName)}
        ${row("Description", data.productDescription)}
        ${row("Core technology", data.coreTechnology)}
        ${row("Technology", data.technology)}
        ${row("TRL", data.trl)}
        ${row("Test report", data.testReport)}
        ${row("Has IP/patents", data.hasIp)}
      </table>

      <h3 style="margin-bottom:4px;">Team</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("First-time founder", data.firstTimeFounder)}
        ${row("Accomplishments", data.accomplishments)}
        ${row("Number of founders", data.numFounders)}
        ${row("Team size", data.teamSize)}
      </table>

      <h3 style="margin-bottom:4px;">Market</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Sector", data.sector)}
        ${row("Ideal customer", data.idealCustomer)}
        ${row("Use cases", data.useCases)}
        ${row("Business model", data.businessModel)}
        ${row("Number of customers", data.numCustomers)}
        ${row("Marquee customers", data.marqueeCustomers)}
        ${row("MRR (INR)", data.mrr)}
        ${row("Annual revenue (INR)", data.annualRevenue)}
      </table>

      <h3 style="margin-bottom:4px;">Funding</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Raised funding", data.raisedFunding)}
      </table>

      <div style="margin-top:24px;padding-top:16px;border-top:1px solid #e5e5e5;font-size:13px;color:#555;">
        This startup submission has been saved to the database. Review all details in the
        <a href="${process.env.NEXT_PUBLIC_SITE_URL || "https://tgmath.org"}/admin">TG MATH Admin Portal</a>.
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  let data: ApplicationPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  for (const field of requiredFields) {
    if (!data[field]) {
      return NextResponse.json(
        { error: `Missing required field: ${field}` },
        { status: 400 }
      );
    }
  }

  // Persist application to Supabase if configured
  const supabase = getSupabaseAdmin();
  let savedToDb = false;
  if (supabase) {
    try {
      const { error: dbError } = await supabase.from("applications").insert({
        program: data.program || "co-working",
        founder_first_name: data.founderFirstName,
        founder_last_name: data.founderLastName || "",
        founder_email: data.founderEmail,
        founder_phone: data.founderPhone,
        founder_linkedin: data.founderLinkedIn || "",
        startup_name: data.startupName,
        startup_website: data.startupWebsite || "",
        startup_description: data.startupDescription,
        hq_city: data.hqCity || "",
        incorporated: data.incorporated || "",
        pitch_deck: data.pitchDeck || "",
        product_name: data.productName || "",
        product_description: data.productDescription || "",
        core_technology: data.coreTechnology || "",
        technology: Array.isArray(data.technology) ? data.technology : [],
        trl: Number.isFinite(data.trl) ? data.trl : 1,
        test_report: data.testReport || "",
        has_ip: data.hasIp || "",
        first_time_founder: data.firstTimeFounder || "",
        accomplishments: data.accomplishments || "",
        num_founders: data.numFounders || "",
        team_size: data.teamSize || "",
        sector: data.sector || "",
        ideal_customer: data.idealCustomer || "",
        use_cases: data.useCases || "",
        business_model: Array.isArray(data.businessModel) ? data.businessModel : [],
        num_customers: data.numCustomers || "",
        marquee_customers: data.marqueeCustomers || "",
        mrr: data.mrr || "",
        annual_revenue: data.annualRevenue || "",
        raised_funding: data.raisedFunding || "",
      });
      if (!dbError) {
        savedToDb = true;
      }
    } catch {
      // Continue to send email alert even if DB insert fails
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (savedToDb) {
      return NextResponse.json({ ok: true, savedToDb: true });
    }
    return NextResponse.json(
      { error: "Email service and database are not configured." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);
  const to = process.env.APPLICATIONS_EMAIL_TO ?? "Reachus@tgmath.org";
  const rawFrom = process.env.APPLICATIONS_EMAIL_FROM?.trim();
  const from = rawFrom
    ? rawFrom.includes("@")
      ? rawFrom
      : `${rawFrom} <noreply@tgmath.org>`
    : "TG MATH <noreply@tgmath.org>";

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.founderEmail,
      subject: `Startup Submission Alert — ${data.startupName} (${data.program})`,
      html: buildEmailHtml(data),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 502 });
    }

    return NextResponse.json({ ok: true, savedToDb });
  } catch {
    if (savedToDb) {
      return NextResponse.json({ ok: true, savedToDb: true, emailWarning: "Email delivery failed." });
    }
    return NextResponse.json(
      { error: "Failed to send application email." },
      { status: 500 }
    );
  }
}
