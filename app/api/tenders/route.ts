import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { defaultTenders, type TenderItem } from "@/lib/default-data";

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ source: "fallback", tenders: defaultTenders });
  }

  const { data: tenders, error } = await supabase
    .from("tenders")
    .select("*, tender_documents(*)")
    .order("created_at", { ascending: false });

  if (error || !tenders) {
    return NextResponse.json({
      source: "fallback",
      tenders: defaultTenders,
      warning: error?.message,
    });
  }

  const mapped: TenderItem[] = tenders.map((row) => ({
    id: row.id,
    title: row.title,
    ref: row.ref_number,
    published: row.published,
    closes: row.closes,
    status: row.status,
    category: row.category,
    scope: row.scope,
    submissionEmail: row.submission_email,
    documents: Array.isArray(row.tender_documents)
      ? row.tender_documents.map((doc: Record<string, string>) => ({
          id: doc.id,
          fileName: doc.file_name,
          label: doc.label,
          sizeLabel: doc.size_label,
          url: doc.public_url,
          uploadedAt: doc.uploaded_at,
        }))
      : [],
  }));

  return NextResponse.json({ source: "supabase", tenders: mapped });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let body: {
    title?: string;
    ref?: string;
    closes?: string;
    category?: "active" | "previous";
    status?: "Open" | "Closed" | "Awarded";
    scope?: string;
    submissionEmail?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.title?.trim() || !body.ref?.trim() || !body.scope?.trim()) {
    return NextResponse.json(
      { error: "Tender title, reference number, and scope are required." },
      { status: 400 }
    );
  }

  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const category = body.category === "previous" ? "previous" : "active";
  const status: "Open" | "Closed" | "Awarded" =
    category === "active"
      ? "Open"
      : body.status === "Awarded"
        ? "Awarded"
        : "Closed";

  const newTender: TenderItem = {
    id: `tnd-${Date.now()}`,
    title: body.title.trim(),
    ref: body.ref.trim(),
    published: today,
    closes: body.closes?.trim() || "TBD",
    status,
    category,
    scope: body.scope.trim(),
    submissionEmail: body.submissionEmail?.trim() || "procurement@mat-hub.ai",
    documents: [],
  };

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ source: "fallback", tender: newTender }, { status: 201 });
  }

  const { error } = await supabase.from("tenders").insert({
    id: newTender.id,
    title: newTender.title,
    ref_number: newTender.ref,
    published: newTender.published,
    closes: newTender.closes,
    status: newTender.status,
    category: newTender.category,
    scope: newTender.scope,
    submission_email: newTender.submissionEmail,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ source: "supabase", tender: newTender }, { status: 201 });
}
