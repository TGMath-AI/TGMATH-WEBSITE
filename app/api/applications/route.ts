import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ source: "fallback", applications: [] });
  }

  const { data, error } = await supabase
    .from("applications")
    .select("id, program, founder_first_name, founder_last_name, founder_email, startup_name, sector, status, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error || !data) {
    return NextResponse.json({ source: "fallback", applications: [], warning: error?.message });
  }

  return NextResponse.json({ source: "supabase", applications: data });
}
