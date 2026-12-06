"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  Calendar,
  Download,
  FileText,
  MapPin,
  Plus,
  Upload,
  X,
} from "lucide-react";

export type AttachedDocument = {
  id: string;
  fileName: string;
  sizeLabel: string;
  url: string;
  uploadedAt: string;
};

export type JobOpening = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  posted: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  documents: AttachedDocument[];
};

const STORAGE_KEY = "tg-math-careers-v1";

const initialJobs: JobOpening[] = [
  {
    id: "lead-ai-ml-architect",
    title: "Lead AI/ML Solutions Architect",
    department: "Technology & Infrastructure",
    location: "Hyderabad (On-site)",
    type: "Full-time",
    posted: "20 Nov 2026",
    summary:
      "Lead GPU cluster architecture, model optimization, and technical mentorship for AI-first startups incubated at TG MATH AI Centre of Excellence.",
    responsibilities: [
      "Design scalable MLOps, training, and inference pipelines for cohort startups.",
      "Advise founders on foundation model fine-tuning, RAG architectures, and evaluation.",
      "Coordinate cloud and GPU compute allocations with AWS, Google Cloud, Azure, and domestic GPU partners.",
    ],
    qualifications: [
      "6+ years of experience building production ML/AI systems and distributed compute infrastructure.",
      "Hands-on expertise with PyTorch, CUDA/GPU optimization, and Kubernetes.",
      "Strong communication skills for mentoring technical founders and enterprise partners.",
    ],
    documents: [
      {
        id: "jd-1",
        fileName: "jd-ai-ml-architect.pdf",
        sizeLabel: "Official JD · PDF",
        url: "/docs/jd-ai-ml-architect.pdf",
        uploadedAt: "20 Nov 2026",
      },
    ],
  },
  {
    id: "program-manager-incubation",
    title: "Program Manager — AI Incubation",
    department: "Programs & Ecosystem",
    location: "Hyderabad (On-site)",
    type: "Full-time",
    posted: "25 Nov 2026",
    summary:
      "Manage flagship acceleration cohorts including MATH Nuage and corporate innovation challenges, connecting startups with mentors and investors.",
    responsibilities: [
      "Own end-to-end execution of startup selection, onboarding, and demo days.",
      "Curate AI masterclasses, mentor office hours, and enterprise pilot engagements.",
      "Track cohort milestones and impact reporting for the Planning Department and DST NIDHI.",
    ],
    qualifications: [
      "4+ years in startup incubation, venture ecosystem management, or technology consulting.",
      "Proven track record running multi-stakeholder programmes with government or enterprise partners.",
      "Bachelor's or Master's degree in Engineering, Management, or a related field.",
    ],
    documents: [
      {
        id: "jd-2",
        fileName: "jd-program-manager.pdf",
        sizeLabel: "Official JD · PDF",
        url: "/docs/jd-program-manager.pdf",
        uploadedAt: "25 Nov 2026",
      },
    ],
  },
  {
    id: "data-platform-engineer",
    title: "Data Platform Engineer (Data Lake)",
    department: "Platforms & Data Lake",
    location: "Hyderabad (Hybrid)",
    type: "Full-time",
    posted: "01 Dec 2026",
    summary:
      "Build and maintain curated public and domain datasets for the TG MATH Data Lake platform serving startups, researchers, and government pilots.",
    responsibilities: [
      "Architect ingestion, anonymization, and governance pipelines for multi-modal datasets.",
      "Collaborate with academic researchers and startups to publish benchmark datasets.",
      "Ensure data security, access control, and compliance with national data governance standards.",
    ],
    qualifications: [
      "3+ years in data engineering with Python, Spark/DuckDB, and cloud object storage.",
      "Experience with dataset versioning, metadata catalogues, and API access layers.",
    ],
    documents: [
      {
        id: "jd-3",
        fileName: "jd-data-engineer.pdf",
        sizeLabel: "Official JD · PDF",
        url: "/docs/jd-data-engineer.pdf",
        uploadedAt: "01 Dec 2026",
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

export function CareersDirectory() {
  const [jobs, setJobs] = useState<JobOpening[]>(initialJobs);
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [showPostForm, setShowPostForm] = useState(false);

  // New job form state
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("Technology & Infrastructure");
  const [location, setLocation] = useState("Hyderabad (On-site)");
  const [type, setType] = useState("Full-time");
  const [summary, setSummary] = useState("");
  const [newJobFile, setNewJobFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as JobOpening[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setJobs(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistJobs = (updated: JobOpening[]) => {
    setJobs(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors for very large files
    }
  };

  const departments = ["All", ...Array.from(new Set(jobs.map((j) => j.department)))];
  const filteredJobs =
    selectedDept === "All"
      ? jobs
      : jobs.filter((j) => j.department === selectedDept);

  const handleAttachJdToJob = async (jobId: string, file: File | null) => {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setUploadError("Please upload a valid PDF document (.pdf).");
      return;
    }
    setUploadError(null);
    const dataUrl = await readFileAsDataUrl(file);
    const newDoc: AttachedDocument = {
      id: `doc-${Date.now()}`,
      fileName: file.name,
      sizeLabel: `${formatBytes(file.size)} · PDF`,
      url: dataUrl,
      uploadedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    const updated = jobs.map((job) =>
      job.id === jobId ? { ...job, documents: [...job.documents, newDoc] } : job
    );
    persistJobs(updated);
    if (activeJob && activeJob.id === jobId) {
      const refreshed = updated.find((j) => j.id === jobId) ?? null;
      setActiveJob(refreshed);
    }
  };

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;

    const docs: AttachedDocument[] = [];
    if (newJobFile) {
      if (
        newJobFile.type !== "application/pdf" &&
        !newJobFile.name.toLowerCase().endsWith(".pdf")
      ) {
        setUploadError("Please attach a valid PDF file for the Job Description.");
        return;
      }
      const dataUrl = await readFileAsDataUrl(newJobFile);
      docs.push({
        id: `doc-${Date.now()}`,
        fileName: newJobFile.name,
        sizeLabel: `${formatBytes(newJobFile.size)} · PDF`,
        url: dataUrl,
        uploadedAt: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      });
    }

    const created: JobOpening = {
      id: `job-${Date.now()}`,
      title: title.trim(),
      department,
      location: location.trim() || "Hyderabad (On-site)",
      type,
      posted: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      summary: summary.trim(),
      responsibilities: [
        "Refer to the attached Job Description PDF for full responsibilities and deliverables.",
      ],
      qualifications: [
        "Refer to the attached Job Description PDF for eligibility and qualification criteria.",
      ],
      documents: docs,
    };

    persistJobs([created, ...jobs]);
    setTitle("");
    setSummary("");
    setNewJobFile(null);
    setUploadError(null);
    setShowPostForm(false);
  };

  return (
    <>
      {/* Top Controls: Department Filter + Upload/Post Role Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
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

        <button
          type="button"
          onClick={() => setShowPostForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium hover:bg-foreground/5 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          {showPostForm ? "Close upload form" : "Post role & upload JD PDF"}
        </button>
      </div>

      {uploadError && (
        <div className="mb-8 border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {uploadError}
        </div>
      )}

      {/* Upload / Post New Job Panel */}
      {showPostForm && (
        <form
          onSubmit={handleCreateJob}
          className="mb-12 border border-foreground/15 bg-foreground/[0.02] p-6 lg:p-8 space-y-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                HR &amp; Hiring Portal
              </span>
              <h3 className="font-display text-2xl mt-1">
                Publish New Opening &amp; Attach JD PDF
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Role Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Senior AI Research Engineer"
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              >
                <option value="Technology & Infrastructure">Technology &amp; Infrastructure</option>
                <option value="Programs & Ecosystem">Programs &amp; Ecosystem</option>
                <option value="Platforms & Data Lake">Platforms &amp; Data Lake</option>
                <option value="Operations & Finance">Operations &amp; Finance</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Employment Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
              >
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Fellowship">Fellowship</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Role Summary *</label>
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Brief overview of the position, key focus areas, and reporting line..."
              className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Attach Job Description (JD PDF)
            </label>
            <label className="flex items-center justify-between gap-4 border border-dashed border-foreground/25 bg-background px-5 py-4 cursor-pointer hover:border-foreground/50 transition-colors">
              <span className="flex items-center gap-3 text-sm text-muted-foreground">
                <Upload className="w-4 h-4 text-foreground" />
                {newJobFile ? (
                  <span className="text-foreground font-medium">
                    {newJobFile.name} ({formatBytes(newJobFile.size)})
                  </span>
                ) : (
                  "Choose a PDF file (.pdf) to attach as the Job Description"
                )}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 border border-foreground/20">
                Browse PDF
              </span>
              <input
                type="file"
                accept=".pdf,application/pdf"
                className="sr-only"
                onChange={(e) => setNewJobFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              Publish Opening
            </button>
            <button
              type="button"
              onClick={() => setShowPostForm(false)}
              className="px-5 py-2.5 rounded-full border border-foreground/20 text-sm hover:bg-foreground/5 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Job Openings List */}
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
                  className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-5 py-3 text-sm font-medium hover:bg-foreground/90 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download JD
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Job Detail + JD Upload/Download Modal */}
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

            {/* Associated JD PDFs */}
            <div className="border-t border-foreground/10 pt-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                  Job Description Documents (PDF)
                </h3>
                <label className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer border border-foreground/20 px-3 py-1.5 hover:bg-foreground/5 transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  Attach JD PDF
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      void handleAttachJdToJob(activeJob.id, file);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>

              {activeJob.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No JD PDF attached yet. Use &ldquo;Attach JD PDF&rdquo; to upload one.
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

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-foreground/10">
              <p className="text-xs text-muted-foreground">
                To apply, email your CV to{" "}
                <a href="mailto:Reachus@tgmath.org" className="underline text-foreground">
                  Reachus@tgmath.org
                </a>
              </p>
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
    </>
  );
}
