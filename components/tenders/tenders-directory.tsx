"use client";

import { useEffect, useState } from "react";
import { Calendar, Download, Eye, FileText, X } from "lucide-react";
import {
  defaultTenders,
  type TenderDocument,
  type TenderItem,
} from "@/lib/default-data";

export type { TenderDocument, TenderItem };

export function TendersDirectory() {
  const [tenders, setTenders] = useState<TenderItem[]>(defaultTenders);
  const [selectedTender, setSelectedTender] = useState<TenderItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadTenders() {
      try {
        const res = await fetch("/api/tenders");
        if (res.ok) {
          const data = (await res.json()) as {
            source?: string;
            tenders?: TenderItem[];
          };
          if (!cancelled && data.source === "supabase" && Array.isArray(data.tenders)) {
            setTenders(data.tenders);
          }
        }
      } catch {
        // Keep default fallback tenders
      }
    }
    void loadTenders();
    return () => {
      cancelled = true;
    };
  }, []);

  const activeTenders = tenders.filter((t) => t.category === "active");
  const previousTenders = tenders.filter((t) => t.category === "previous");

  return (
    <>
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

            <div className="border-t border-foreground/10 pt-6 mb-6">
              <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Tender Notices &amp; Related Documents (PDF)
              </h3>

              {selectedTender.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No documents attached to this tender.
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
