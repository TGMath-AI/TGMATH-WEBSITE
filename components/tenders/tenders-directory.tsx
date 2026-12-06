"use client";

import { useEffect, useState } from "react";
import { Calendar, Download, Eye, FileText, Plus, Upload, X } from "lucide-react";

export type TenderDocument = {
  id: string;
  fileName: string;
  label: string;
  sizeLabel: string;
  url: string;
  uploadedAt: string;
};

export type TenderItem = {
  id: string;
  name: string;
  publishedDate: string;
  description: string;
  documents: TenderDocument[];
};

const STORAGE_KEY = "tg-math-tenders-v1";

const initialTenders: TenderItem[] = [];

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export function TendersDirectory() {
  const [tenders, setTenders] = useState<TenderItem[]>(initialTenders);
  const [selectedTender, setSelectedTender] = useState<TenderItem | null>(null);
  const [showPublishForm, setShowPublishForm] = useState(false);

  // Form state for publishing a new tender
  const [name, setName] = useState("");
  const [publishedDate, setPublishedDate] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TenderItem[];
        if (Array.isArray(parsed)) {
          setTenders(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistTenders = (updated: TenderItem[]) => {
    setTenders(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }
  };

  const handleAttachDocToTender = async (tenderId: string, fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const newDocs: TenderDocument[] = [];

    for (const file of Array.from(fileList)) {
      const dataUrl = await readFileAsDataUrl(file);
      newDocs.push({
        id: `tdoc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: file.name,
        label: "Supporting Document",
        sizeLabel: formatBytes(file.size),
        url: dataUrl,
        uploadedAt: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      });
    }

    const updated = tenders.map((t) =>
      t.id === tenderId ? { ...t, documents: [...t.documents, ...newDocs] } : t
    );
    persistTenders(updated);
    if (selectedTender && selectedTender.id === tenderId) {
      setSelectedTender(updated.find((t) => t.id === tenderId) ?? null);
    }
  };

  const handlePublishTender = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !publishedDate.trim() || !description.trim()) return;

    const attachedDocs: TenderDocument[] = [];
    for (const file of files) {
      const dataUrl = await readFileAsDataUrl(file);
      attachedDocs.push({
        id: `tdoc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: file.name,
        label: "Supporting Document",
        sizeLabel: formatBytes(file.size),
        url: dataUrl,
        uploadedAt: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      });
    }

    const newTender: TenderItem = {
      id: `tnd-${Date.now()}`,
      name: name.trim(),
      publishedDate: publishedDate.trim(),
      description: description.trim(),
      documents: attachedDocs,
    };

    persistTenders([newTender, ...tenders]);
    setName("");
    setPublishedDate("");
    setDescription("");
    setFiles([]);
    setShowPublishForm(false);
  };

  return (
    <>
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
        <p className="text-sm text-muted-foreground">
          Showing {tenders.length} {tenders.length === 1 ? "tender" : "tenders"}.
        </p>
        <button
          type="button"
          onClick={() => setShowPublishForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium hover:bg-foreground/5 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          {showPublishForm ? "Close publish form" : "Publish tender"}
        </button>
      </div>

      {/* Publish New Tender Form */}
      {showPublishForm && (
        <form
          onSubmit={handlePublishTender}
          className="mb-16 border border-foreground/15 bg-foreground/[0.02] p-6 lg:p-8 space-y-6"
        >
          <div>
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              Procurement Portal
            </span>
            <h3 className="font-display text-2xl mt-1">Publish Tender</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Tender Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="What is the tender?"
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tender Published Date *</label>
              <input
                type="date"
                required
                value={publishedDate}
                onChange={(e) => setPublishedDate(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the tender..."
              className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Supporting Document (optional)</label>
            <label className="flex items-center justify-between gap-4 border border-dashed border-foreground/25 bg-background px-5 py-4 cursor-pointer hover:border-foreground/50 transition-colors">
              <span className="flex items-center gap-3 text-sm text-muted-foreground">
                <Upload className="w-4 h-4 text-foreground" />
                {files.length > 0 ? (
                  <span className="text-foreground font-medium">
                    {files.length} {files.length === 1 ? "file" : "files"} selected:{" "}
                    {files.map((f) => f.name).join(", ")}
                  </span>
                ) : (
                  "Select one or more supporting documents (any file type)"
                )}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 border border-foreground/20">
                Browse files
              </span>
              <input
                type="file"
                multiple
                className="sr-only"
                onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              />
            </label>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              Publish Tender
            </button>
            <button
              type="button"
              onClick={() => setShowPublishForm(false)}
              className="px-5 py-2.5 rounded-full border border-foreground/20 text-sm hover:bg-foreground/5 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Tenders List */}
      <div>
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-4">
            Tenders
          </span>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Published tenders.
          </h2>
        </div>

        {tenders.length === 0 ? (
          <p className="text-muted-foreground">No tenders published yet.</p>
        ) : (
          <div className="grid gap-px bg-foreground/10">
            {tenders.map((tender) => (
              <div
                key={tender.id}
                className="bg-background p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10"
              >
                <div className="flex-1">
                  <h3 className="font-display text-xl lg:text-2xl">{tender.name}</h3>
                  <div className="flex flex-wrap gap-6 mt-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Published {tender.publishedDate}
                    </span>
                    <span className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      {tender.documents.length}{" "}
                      {tender.documents.length === 1 ? "Document" : "Documents"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedTender(tender)}
                    className="inline-flex items-center justify-center gap-2 border border-foreground/20 px-5 py-3 text-sm font-medium hover:bg-foreground/5 hover:border-foreground/40 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    View details
                  </button>
                  {tender.documents[0] && (
                    <a
                      href={tender.documents[0].url}
                      download={tender.documents[0].fileName}
                      className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-5 py-3 text-sm font-medium hover:bg-foreground/90 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tender Detail & Document Upload/Download Modal */}
      {selectedTender && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tender-modal-title"
        >
          <div className="bg-background border border-foreground/15 max-w-2xl w-full p-8 lg:p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedTender(null)}
              className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close tender details"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 id="tender-modal-title" className="font-display text-3xl lg:text-4xl leading-tight mb-4">
              {selectedTender.name}
            </h2>

            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-6">
              <span>Published: {selectedTender.publishedDate}</span>
            </div>

            <div className="mb-8">
              <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Description
              </h3>
              <p className="text-foreground/90 leading-relaxed">{selectedTender.description}</p>
            </div>

            {/* Uploaded Documents */}
            <div className="border-t border-foreground/10 pt-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                  Supporting Documents
                </h3>
                <label className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer border border-foreground/20 px-3 py-1.5 hover:bg-foreground/5 transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  Upload document
                  <input
                    type="file"
                    multiple
                    className="sr-only"
                    onChange={(e) => {
                      void handleAttachDocToTender(selectedTender.id, e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>

              {selectedTender.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No documents uploaded yet. Use &ldquo;Upload document&rdquo; to attach a file.
                </p>
              ) : (
                <div className="space-y-2">
                  {selectedTender.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between gap-4 border border-foreground/10 p-3.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{doc.fileName}</p>
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {doc.label} · {doc.sizeLabel} · {doc.uploadedAt}
                          </p>
                        </div>
                      </div>
                      <a
                        href={doc.url}
                        download={doc.fileName}
                        className="inline-flex items-center gap-1.5 bg-foreground text-background px-4 py-2 text-xs font-medium hover:bg-foreground/90 transition-colors shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end pt-4 border-t border-foreground/10">
              <button
                type="button"
                onClick={() => setSelectedTender(null)}
                className="px-5 py-2.5 rounded-full border border-foreground/20 text-sm font-medium hover:bg-foreground/5 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
