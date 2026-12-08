import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { defaultBoardMembers, type BoardMember } from "@/lib/default-data";

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({
      source: "fallback",
      members: defaultBoardMembers.map((m, i) => ({ ...m, displayOrder: i + 1 })),
    });
  }

  const { data, error } = await supabase
    .from("board_members")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !data) {
    return NextResponse.json({
      source: "fallback",
      members: defaultBoardMembers.map((m, i) => ({ ...m, displayOrder: i + 1 })),
      warning: error?.message,
    });
  }

  const mapped: BoardMember[] = data.map((row) => ({
    id: row.id,
    name: row.name,
    designation: row.designation,
    affiliation: row.affiliation,
    category: row.category,
    bio: row.bio,
    photo: row.photo_url || "/placeholder-user.jpg",
    logo: row.logo_url || undefined,
    displayOrder: row.display_order ?? 0,
  }));

  return NextResponse.json({ source: "supabase", members: mapped });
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
    name?: string;
    designation?: string;
    affiliation?: string;
    category?: string;
    bio?: string;
    photo?: string;
    logo?: string;
    displayOrder?: number;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.name?.trim() || !body.designation?.trim()) {
    return NextResponse.json(
      { error: "Name and designation are required." },
      { status: 400 }
    );
  }

  const member: BoardMember = {
    id: `bod-${Date.now()}`,
    name: body.name.trim(),
    designation: body.designation.trim(),
    affiliation: body.affiliation?.trim() || "TG MATH AI Centre of Excellence",
    category: body.category?.trim() || "Director",
    bio: body.bio?.trim() || "",
    photo: body.photo?.trim() || "/placeholder-user.jpg",
    logo: body.logo?.trim() || undefined,
    displayOrder: Number.isFinite(body.displayOrder) ? Number(body.displayOrder) : 99,
  };

  const { error } = await supabase.from("board_members").insert({
    id: member.id,
    name: member.name,
    designation: member.designation,
    affiliation: member.affiliation,
    category: member.category,
    bio: member.bio,
    photo_url: member.photo,
    logo_url: member.logo || "",
    display_order: member.displayOrder,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ member }, { status: 201 });
}
