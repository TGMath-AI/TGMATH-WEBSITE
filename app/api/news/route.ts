import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { defaultMediaItems, type MediaItem } from "@/lib/default-data";

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ source: "fallback", articles: defaultMediaItems });
  }

  const { data, error } = await supabase
    .from("news_articles")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) {
    return NextResponse.json({
      source: "fallback",
      articles: defaultMediaItems,
      warning: error?.message,
    });
  }

  const mapped: MediaItem[] = data.map((row) => ({
    id: row.id,
    title: row.title,
    publication: row.publication,
    category: row.category,
    date: row.published_date,
    summary: row.summary,
    excerpt: row.excerpt,
    image: row.image_url || undefined,
    url: row.article_url,
  }));

  return NextResponse.json({ source: "supabase", articles: mapped });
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
    publication?: string;
    category?: MediaItem["category"];
    date?: string;
    summary?: string;
    excerpt?: string;
    image?: string;
    url?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.title?.trim() || !body.publication?.trim() || !body.summary?.trim()) {
    return NextResponse.json(
      { error: "Title, publication, and summary are required." },
      { status: 400 }
    );
  }

  const article: MediaItem = {
    id: `news-${Date.now()}`,
    title: body.title.trim(),
    publication: body.publication.trim(),
    category: body.category || "Press Coverage",
    date:
      body.date?.trim() ||
      new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    summary: body.summary.trim(),
    excerpt: body.excerpt?.trim() || body.summary.trim(),
    image: body.image?.trim() || undefined,
    url: body.url?.trim() || "#article",
  };

  const { error } = await supabase.from("news_articles").insert({
    id: article.id,
    title: article.title,
    publication: article.publication,
    category: article.category,
    published_date: article.date,
    summary: article.summary,
    excerpt: article.excerpt,
    image_url: article.image || null,
    article_url: article.url,
    display_order: 0,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ article }, { status: 201 });
}
