import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { STORAGE_BUCKETS, getSupabaseAdmin } from "@/lib/supabase";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id: tenderId } = await context.params;
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and keys to .env.local." },
      { status: 503 }
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const label = (formData.get("label") as string | null) || "Tender Notice / Related Document";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No PDF file provided." }, { status: 400 });
  }

  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    return NextResponse.json({ error: "Only PDF files (.pdf) are supported." }, { status: 400 });
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const storagePath = `tenders/${tenderId}/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKETS.tenders)
    .upload(storagePath, buffer, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const { data: urlData } = supabase.storage
    .from(STORAGE_BUCKETS.tenders)
    .getPublicUrl(storagePath);

  const uploadedAt = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const docRecord = {
    id: `tdoc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    tender_id: tenderId,
    file_name: file.name,
    label,
    size_label: `${formatBytes(file.size)} · PDF`,
    storage_path: storagePath,
    public_url: urlData.publicUrl,
    uploaded_at: uploadedAt,
  };

  const { error: insertError } = await supabase
    .from("tender_documents")
    .insert(docRecord);

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json(
    {
      document: {
        id: docRecord.id,
        fileName: docRecord.file_name,
        label: docRecord.label,
        sizeLabel: docRecord.size_label,
        url: docRecord.public_url,
        uploadedAt: docRecord.uploaded_at,
      },
    },
    { status: 201 }
  );
}
