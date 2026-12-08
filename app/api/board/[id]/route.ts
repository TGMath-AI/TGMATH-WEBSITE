import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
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

  const updates: Record<string, unknown> = {};
  if (body.name !== undefined) updates.name = body.name.trim();
  if (body.designation !== undefined) updates.designation = body.designation.trim();
  if (body.affiliation !== undefined) updates.affiliation = body.affiliation.trim();
  if (body.category !== undefined) updates.category = body.category.trim();
  if (body.bio !== undefined) updates.bio = body.bio.trim();
  if (body.photo !== undefined) updates.photo_url = body.photo.trim() || "/placeholder-user.jpg";
  if (body.logo !== undefined) updates.logo_url = body.logo.trim();
  if (body.displayOrder !== undefined) updates.display_order = body.displayOrder;

  const { error } = await supabase.from("board_members").update(updates).eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  }

  const { error } = await supabase.from("board_members").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
