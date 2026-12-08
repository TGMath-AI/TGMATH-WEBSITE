import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { defaultJobs, type JobOpening } from "@/lib/default-data";

export type AdminJobOpening = JobOpening & { isActive?: boolean };

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const wantsAll = searchParams.get("all") === "true";
  const includeAll = wantsAll ? await isAdminAuthenticated() : false;

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({
      source: "fallback",
      careers: defaultJobs.map((j) => ({ ...j, isActive: true })),
    });
  }

  let query = supabase
    .from("careers")
    .select("*, career_documents(*)")
    .order("created_at", { ascending: false });

  if (!includeAll) {
    query = query.eq("is_active", true);
  }

  const { data: careers, error } = await query;

  if (error || !careers) {
    return NextResponse.json({
      source: "fallback",
      careers: defaultJobs.map((j) => ({ ...j, isActive: true })),
      warning: error?.message,
    });
  }

  const mapped: AdminJobOpening[] = careers.map((row) => ({
    id: row.id,
    title: row.title,
    department: row.department,
    location: row.location,
    type: row.employment_type,
    posted: row.posted,
    summary: row.summary,
    isActive: row.is_active,
    responsibilities: Array.isArray(row.responsibilities) ? row.responsibilities : [],
    qualifications: Array.isArray(row.qualifications) ? row.qualifications : [],
    documents: Array.isArray(row.career_documents)
      ? row.career_documents.map((doc: Record<string, string>) => ({
          id: doc.id,
          fileName: doc.file_name,
          sizeLabel: doc.size_label,
          url: doc.public_url,
          uploadedAt: doc.uploaded_at,
        }))
      : [],
  }));

  return NextResponse.json({ source: "supabase", careers: mapped });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  }

  let body: {
    title?: string;
    department?: string;
    location?: string;
    type?: string;
    summary?: string;
    responsibilities?: string[];
    qualifications?: string[];
    isActive?: boolean;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.title?.trim() || !body.summary?.trim()) {
    return NextResponse.json(
      { error: "Role title and summary are required." },
      { status: 400 }
    );
  }

  const posted = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const isActive = body.isActive ?? true;
  const newJob: AdminJobOpening = {
    id: `job-${Date.now()}`,
    title: body.title.trim(),
    department: body.department?.trim() || "Technology & Infrastructure",
    location: body.location?.trim() || "Hyderabad (On-site)",
    type: body.type?.trim() || "Full-time",
    posted,
    summary: body.summary.trim(),
    isActive,
    responsibilities: body.responsibilities?.length
      ? body.responsibilities
      : ["Refer to the attached Job Description PDF for full responsibilities and deliverables."],
    qualifications: body.qualifications?.length
      ? body.qualifications
      : ["Refer to the attached Job Description PDF for eligibility and qualification criteria."],
    documents: [],
  };

  const { error } = await supabase.from("careers").insert({
    id: newJob.id,
    title: newJob.title,
    department: newJob.department,
    location: newJob.location,
    employment_type: newJob.type,
    posted: newJob.posted,
    summary: newJob.summary,
    responsibilities: newJob.responsibilities,
    qualifications: newJob.qualifications,
    is_active: isActive,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ source: "supabase", career: newJob }, { status: 201 });
}
