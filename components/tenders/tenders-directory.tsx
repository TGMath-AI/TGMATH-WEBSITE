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
  title: string;
  ref: string;
  published: string;
  closes: string;
  status: "Open" | "Closed" | "Awarded";
  category: "active" | "previous";
  scope: string;
  submissionEmail: string;
  documents: TenderDocument[];
};

const STORAGE_KEY = "tg-math-tenders-v1";

const initialTenders: TenderItem[] = [
  {
    id: "tnd-2026-01",
    title: "Supply & Installation of GPU Compute Infrastructure",
    ref: "MATH/TND/2026/01",
    published: "15 Nov 2026",
    closes: "20 Dec 2026",
    status: "Open",
    category: "active",
    scope:
      "Supply, installation, commissioning, and 3-year comprehensive AMC of enterprise GPU compute nodes, high-speed interconnect, and storage at TG MATH, T-Hub Phase 2, Hyderabad.",
    submissionEmail: "Reachus@tgmath.org",
    documents: [
      {
        id: "tdoc-1",
        fileName: "tender-gpu-compute-2026-01.pdf",
        label: "Tender Notice & RFP",
        sizeLabel: "Official Notice · PDF",
        url: "/docs/tender-gpu-compute-2026-01.pdf",
        uploadedAt: "15 Nov 2026",
      },
    ],
  },
  {
    id: "tnd-2026-02",
    title: "Empanelment of AI/ML Mentors & Subject Matter Experts",
    ref: "MATH/TND/2026/02",
    published: "01 Dec 2026",
    closes: "10 Jan 2027",
    status: "Open",
    category: "active",
    scope:
      "Empanelment of domain experts in Generative AI, Healthcare AI, Computer Vision, and MLOps for startup mentorship, cohort masterclasses, and technical evaluations.",
    submissionEmail: "Reachus@tgmath.org",
    documents: [
      {
        id: "tdoc-2",
        fileName: "tender-ai-mentors-2026-02.pdf",
        label: "Empanelment Notice",
        sizeLabel: "Official Notice · PDF",
        url: "/docs/tender-ai-mentors-2026-02.pdf",
        uploadedAt: "01 Dec 2026",
      },
    ],
  },
  {
    id: "tnd-2025-07",
    title: "Co-working Space Interior Fit-out",
    ref: "MATH/TND/2025/07",
    published: "02 Aug 2025",
    closes: "30 Aug 2025",
    status: "Closed",
    category: "previous",
    scope:
      "Design, civil, electrical, and acoustic interior fit-out for TG MATH AI Centre of Excellence co-working floor at T-Hub, Hyderabad.",
    submissionEmail: "Reachus@tgmath.org",
    documents: [
      {
        id: "tdoc-3",
        fileName: "tender-coworking-2025-07.pdf",
        label: "Tender Notice (Archived)",
        sizeLabel: "Archived · PDF",
        url: "/docs/tender-coworking-2025-07.pdf",
        uploadedAt: "02 Aug 2025",
      },
    ],
  },
  {
    id: "tnd-2025-04",
    title: "Data Lake Platform — Cloud Services Partner",
    ref: "MATH/TND/2025/04",
    published: "10 Apr 2025",
    closes: "05 May 2025",
    status: "Awarded",
    category: "previous",
    scope:
      "Selection of cloud infrastructure and managed storage partner for hosting the TG MATH Data Lake platform.",
    submissionEmail: "Reachus@tgmath.org",
    documents: [
      {
        id: "tdoc-4",
        fileName: "tender-datalake-2025-04.pdf",
        label: "Tender Notice & Award Summary",
        sizeLabel: "Archived · PDF",
        url: "/docs/tender-datalake-2025-04.pdf",
        uploadedAt: "10 Apr 2025",
      },
    ],
  },
];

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

  // Form state for publishing a new tender with notice/related PDFs
  const [title, setTitle] = useState("");
  const [refCode, setRefCode] = useState("");
  const [closes, setCloses] = useState("");
  const [category, setCategory] = useState<"active" | "previous">("active");
  const [status, setStatus] = useState<"Open" | "Closed" | "Awarded">("Open");
  const [scope, setScope] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TenderItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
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

  const handleAttachPdfToTender = async (tenderId: string, fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const newDocs: TenderDocument[] = [];

    for (const file of Array.from(fileList)) {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        setUploadError("Only PDF documents (.pdf) can be attached to tenders.");
        return;
      }
      const dataUrl = await readFileAsDataUrl(file);
      newDocs.push({
        id: `tdoc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: file.name,
        label: "Tender Notice / Related Document",
        sizeLabel: `${formatBytes(file.size)} · PDF`,
        url: dataUrl,
        uploadedAt: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      });
    }

    setUploadError(null);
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
    if (!title.trim() || !refCode.trim() || !scope.trim()) return;

    const attachedDocs: TenderDocument[] = [];
    for (const file of files) {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        setUploadError("Please attach valid PDF documents (.pdf) only.");
        return;
      }
      const dataUrl = await readFileAsDataUrl(file);
      attachedDocs.push({
        id: `tdoc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: file.name,
        label: "Tender Notice / Related Document",
        sizeLabel: `${formatBytes(file.size)} · PDF`,
        url: dataUrl,
        uploadedAt: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      });
    }

    const today = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newTender: TenderItem = {
      id: `tnd-${Date.now()}`,
      title: title.trim(),
      ref: refCode.trim(),
      published: today,
      closes: closes.trim() || "TBD",
      status: category === "active" ? "Open" : status === "Open" ? "Closed" : status,
      category,
      scope: scope.trim(),
      submissionEmail: "Reachus@tgmath.org",
      documents: attachedDocs,
    };

    persistTenders([newTender, ...tenders]);
    setTitle("");
    setRefCode("");
    setCloses("");
    setScope("");
    setFiles([]);
    setUploadError(null);
    setShowPublishForm(false);
  };

  const activeTenders = tenders.filter((t) => t.category === "active");
  const previousTenders = tenders.filter((t) => t.category === "previous");

  return (
    <>
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
        <p className="text-sm text-muted-foreground">
          Showing {activeTenders.length} active and {previousTenders.length} previous tenders.
        </p>
        <button
          type="button"
          onClick={() => setShowPublishForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium hover:bg-foreground/5 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          {showPublishForm ? "Close upload form" : "Publish tender & upload PDFs"}
        </button>
      </div>

      {uploadError && (
        <div className="mb-8 border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {uploadError}
        </div>
      )}

      {/* Publish New Tender + PDF Upload Form */}
      {showPublishForm && (
        <form
          onSubmit={handlePublishTender}
          className="mb-16 border border-foreground/15 bg-foreground/[0.02] p-6 lg:p-8 space-y-6"
        >
          <div>
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              Procurement Portal
            </span>
            <h3 className="font-display text-2xl mt-1">
              Publish Tender Notice &amp; Upload Related PDFs
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Tender Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Cloud Security Audit & VAPT Services"
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Reference Number *</label>
              <input
                type="text"
                required
                value={refCode}
                onChange={(e) => setRefCode(e.target.value)}
                placeholder="e.g. MATH/TND/2026/03"
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Listing Section</label>
              <select
                value={category}
                onChange={(e) => {
                  const val = e.target.value as "active" | "previous";
                  setCategory(val);
                  setStatus(val === "active" ? "Open" : "Closed");
                }}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              >
                <option value="active">Active Tenders</option>
                <option value="previous">Previous Tenders</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Closing Date</label>
              <input
                type="text"
                value={closes}
                onChange={(e) => setCloses(e.target.value)}
                placeholder="e.g. 31 Jan 2027"
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Scope &amp; Tender Details *</label>
            <textarea
              required
              rows={3}
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              placeholder="Describe procurement scope, eligibility, and bid submission instructions..."
              className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Upload Tender Notices &amp; Related PDF Documents
            </label>
            <label className="flex items-center justify-between gap-4 border border-dashed border-foreground/25 bg-background px-5 py-4 cursor-pointer hover:border-foreground/50 transition-colors">
              <span className="flex items-center gap-3 text-sm text-muted-foreground">
                <Upload className="w-4 h-4 text-foreground" />
                {files.length > 0 ? (
                  <span className="text-foreground font-medium">
                    {files.length} PDF {files.length === 1 ? "file" : "files"} selected:{" "}
                    {files.map((f) => f.name).join(", ")}
                  </span>
                ) : (
                  "Select one or more PDF files (.pdf) for tender notice, BOQ, or annexures"
                )}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 border border-foreground/20">
                Browse PDFs
              </span>
              <input
                type="file"
                multiple
                accept=".pdf,application/pdf"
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

      {/* Active Tenders */}
      <div className="mb-20">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-4">
            Active tenders
          </span>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Currently open for bidding.
          </h2>
        </div>

        <div className="grid gap-px bg-foreground/10">
          {activeTenders.map((tender) => (
            <div
              key={tender.id}
              className="bg-background p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase bg-foreground text-background px-2 py-1">
                    {tender.status}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{tender.ref}</span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl">{tender.title}</h3>
                <div className="flex flex-wrap gap-6 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Published {tender.published}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Closes {tender.closes}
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
                    Download PDF
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Previous Tenders */}
      <div>
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-4">
            Previous tenders
          </span>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Closed &amp; awarded.
          </h2>
        </div>

        <div className="grid gap-px bg-foreground/10">
          {previousTenders.map((tender) => (
            <div
              key={tender.id}
              className="bg-background p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase border border-foreground/20 text-muted-foreground px-2 py-1">
                    {tender.status}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{tender.ref}</span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl flex items-center gap-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  {tender.title}
                </h3>
                <div className="flex flex-wrap gap-6 mt-3 text-sm text-muted-foreground">
                  <span>Published {tender.published}</span>
                  <span>Closed {tender.closes}</span>
                  <span>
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
                    className="inline-flex items-center justify-center gap-2 border border-foreground/20 px-5 py-3 text-sm font-medium hover:bg-foreground/5 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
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

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-[10px] tracking-widest uppercase bg-foreground text-background px-2.5 py-1">
                {selectedTender.status}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {selectedTender.ref}
              </span>
            </div>

            <h2 id="tender-modal-title" className="font-display text-3xl lg:text-4xl leading-tight mb-4">
              {selectedTender.title}
            </h2>

            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-6">
              <span>Published: {selectedTender.published}</span>
              <span>Closes: {selectedTender.closes}</span>
            </div>

            <div className="mb-8">
              <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Scope &amp; Details
              </h3>
              <p className="text-foreground/90 leading-relaxed">{selectedTender.scope}</p>
            </div>

            {/* Uploaded Documents */}
            <div className="border-t border-foreground/10 pt-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                  Tender Notices &amp; Related Documents (PDF)
                </h3>
                <label className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer border border-foreground/20 px-3 py-1.5 hover:bg-foreground/5 transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  Upload PDF
                  <input
                    type="file"
                    multiple
                    accept=".pdf,application/pdf"
                    className="sr-only"
                    onChange={(e) => {
                      void handleAttachPdfToTender(selectedTender.id, e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>

              {selectedTender.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No documents uploaded yet. Use &ldquo;Upload PDF&rdquo; to attach a tender notice.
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

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-foreground/10">
              <p className="text-xs text-muted-foreground">
                Procurement queries:{" "}
                <a
                  href={`mailto:${selectedTender.submissionEmail}`}
                  className="underline text-foreground"
                >
                  {selectedTender.submissionEmail}
                </a>
              </p>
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
