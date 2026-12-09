"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  MapPin,
  Send,
  Upload,
  X,
} from "lucide-react";
import {
  defaultJobs,
  type AttachedDocument,
  type JobOpening,
} from "@/lib/default-data";

export type { AttachedDocument, JobOpening };

export function CareersDirectory() {
  const [jobs, setJobs] = useState<JobOpening[]>(defaultJobs);
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [applyJob, setApplyJob] = useState<JobOpening | null>(null);

  const [appName, setAppName] = useState("");
  const [appEmail, setAppEmail] = useState("");
  const [appPhone, setAppPhone] = useState("");
  const [appLinkedin, setAppLinkedin] = useState("");
  const [appNote, setAppNote] = useState("");
  const [appResume, setAppResume] = useState<File | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applyDone, setApplyDone] = useState(false);
  const [applyError, setApplyError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadCareers() {
      try {
        const res = await fetch("/api/careers");
        if (res.ok) {
          const data = (await res.json()) as {
            source?: string;
            careers?: JobOpening[];
          };
          if (!cancelled && data.source === "supabase" && Array.isArray(data.careers)) {
            setJobs(data.careers);
          }
        }
      } catch {
        // Keep default fallback jobs
      }
    }
    void loadCareers();
    return () => {
      cancelled = true;
    };
  }, []);

  const openApplyModal = (job: JobOpening) => {
    setActiveJob(null);
    setApplyDone(false);
    setApplyError(null);
    setApplyJob(job);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyJob || !appName.trim() || !appEmail.trim() || !appPhone.trim() || isApplying) {
      return;
    }

    if (!appResume) {
      setApplyError("Please attach your Resume / CV (PDF).");
      return;
    }

    setIsApplying(true);
    setApplyError(null);

    try {
      const fd = new FormData();
      fd.append("careerId", applyJob.id);
      fd.append("jobTitle", applyJob.title);
      fd.append("name", appName.trim());
      fd.append("email", appEmail.trim());
      fd.append("phone", appPhone.trim());
      fd.append("linkedinUrl", appLinkedin.trim());
      fd.append("coverNote", appNote.trim());
      if (appResume) {
        fd.append("resume", appResume);
      }

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: fd,
      });

      const result = (await res.json().catch(() => ({}))) as {
        error?: string;
        emailSent?: boolean;
        emailError?: string | null;
      };

      if (!res.ok) {
        throw new Error(result.error || "Unable to submit application.");
      }

      if (result.emailSent === false && result.emailError) {
        throw new Error(`Application saved, but alert email failed: ${result.emailError}`);
      }

      setApplyDone(true);
      setAppName("");
      setAppEmail("");
      setAppPhone("");
      setAppLinkedin("");
      setAppNote("");
      setAppResume(null);
    } catch (err) {
      setApplyError(err instanceof Error ? err.message : "Failed to submit application.");
    } finally {
      setIsApplying(false);
    }
  };

  const departments = ["All", ...Array.from(new Set(jobs.map((j) => j.department)))];
  const filteredJobs =
    selectedDept === "All"
      ? jobs
      : jobs.filter((j) => j.department === selectedDept);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-10">
        {departments.map((dept) => {
          const active = selectedDept === dept;
          return (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-2 rounded-full text-sm transition-colors border ${
                active
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-muted-foreground border-foreground/15 hover:text-foreground hover:border-foreground/30"
              }`}
            >
              {dept}
            </button>
          );
        })}
      </div>

      {filteredJobs.length === 0 ? (
        <div className="border border-foreground/10 p-10 text-center text-muted-foreground">
          No published job openings in this department at the moment.
        </div>
      ) : (
        <div className="grid gap-px bg-foreground/10">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-background p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="font-mono text-[10px] tracking-widest uppercase bg-foreground text-background px-2.5 py-1">
                    {job.department}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{job.type}</span>
                </div>

                <h3 className="font-display text-2xl lg:text-3xl">{job.title}</h3>
                <p className="text-muted-foreground mt-2 max-w-2xl leading-relaxed">
                  {job.summary}
                </p>

                <div className="flex flex-wrap gap-6 mt-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    Posted {job.posted}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="w-4 h-4" />
                    {job.documents.length}{" "}
                    {job.documents.length === 1 ? "JD Document" : "JD Documents"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveJob(job)}
                  className="inline-flex items-center justify-center gap-2 border border-foreground/20 px-5 py-3 text-sm font-medium hover:bg-foreground/5 hover:border-foreground/40 transition-colors"
                >
                  <Briefcase className="w-4 h-4" />
                  View details
                </button>

                {job.documents[0] && (
                  <a
                    href={job.documents[0].url}
                    download={job.documents[0].fileName}
                    className="inline-flex items-center justify-center gap-2 border border-foreground/20 px-5 py-3 text-sm font-medium hover:bg-foreground/5 hover:border-foreground/40 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download JD
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => openApplyModal(job)}
                  className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-5 py-3 text-sm font-medium hover:bg-foreground/90 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Apply now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Job Details Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-modal-title"
        >
          <div className="bg-background border border-foreground/15 max-w-2xl w-full p-8 lg:p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setActiveJob(null)}
              className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close job details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-[10px] tracking-widest uppercase bg-foreground text-background px-2.5 py-1">
                {activeJob.department}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {activeJob.location} · {activeJob.type}
              </span>
            </div>

            <h2 id="job-modal-title" className="font-display text-3xl lg:text-4xl leading-tight mb-4">
              {activeJob.title}
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              {activeJob.summary}
            </p>

            <div className="space-y-6 mb-8">
              <div>
                <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-3">
                  Key Responsibilities
                </h3>
                <ul className="space-y-2 text-sm text-foreground/90 list-disc pl-5">
                  {activeJob.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-3">
                  Qualifications
                </h3>
                <ul className="space-y-2 text-sm text-foreground/90 list-disc pl-5">
                  {activeJob.qualifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-foreground/10 pt-6 mb-6">
              <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Job Description Documents (PDF)
              </h3>

              {activeJob.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No JD PDF attached to this role.
                </p>
              ) : (
                <div className="space-y-2">
                  {activeJob.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between gap-4 border border-foreground/10 p-3.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{doc.fileName}</p>
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {doc.sizeLabel} · Uploaded {doc.uploadedAt}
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

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-foreground/10">
              <button
                type="button"
                onClick={() => openApplyModal(activeJob)}
                className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
              >
                <Send className="w-4 h-4" />
                Apply for this role
              </button>
              <button
                type="button"
                onClick={() => setActiveJob(null)}
                className="px-5 py-2.5 rounded-full border border-foreground/20 text-sm font-medium hover:bg-foreground/5 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Job Application Modal */}
      {applyJob && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <div className="bg-background border border-foreground/15 max-w-lg w-full p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setApplyJob(null)}
              className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close application form"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              Careers Application
            </span>
            <h2 id="apply-modal-title" className="font-display text-3xl mt-1 mb-6">
              {applyJob.title}
            </h2>

            {applyDone ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 mx-auto text-green-600" />
                <h3 className="font-display text-2xl">Application submitted</h3>
                <p className="text-sm text-muted-foreground">
                  Thank you for applying to TG MATH. Our hiring team has received your
                  application and will review it shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyJob(null)}
                  className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                {applyError && (
                  <div className="border border-red-500/30 bg-red-500/5 px-4 py-2.5 text-xs text-red-600 dark:text-red-400">
                    {applyError}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={appName}
                    onChange={(e) => setAppName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={appEmail}
                      onChange={(e) => setAppEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={appPhone}
                      onChange={(e) => setAppPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    LinkedIn / Portfolio URL
                  </label>
                  <input
                    type="url"
                    value={appLinkedin}
                    onChange={(e) => setAppLinkedin(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Resume / CV (PDF) *
                  </label>
                  <label className="flex items-center justify-between gap-4 border border-dashed border-foreground/25 px-4 py-3 cursor-pointer hover:border-foreground/50 transition-colors">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground truncate">
                      <Upload className="w-4 h-4 shrink-0 text-foreground" />
                      {appResume ? appResume.name : "Attach your resume (.pdf) — required"}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="sr-only"
                      onChange={(e) => {
                        setApplyError(null);
                        setAppResume(e.target.files?.[0] ?? null);
                      }}
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Cover Note</label>
                  <textarea
                    rows={3}
                    value={appNote}
                    onChange={(e) => setAppNote(e.target.value)}
                    placeholder="Briefly share your relevant experience..."
                    className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setApplyJob(null)}
                    className="px-5 py-2.5 rounded-full border border-foreground/20 text-sm hover:bg-foreground/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isApplying}
                    className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors disabled:opacity-50"
                  >
                    {isApplying ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
