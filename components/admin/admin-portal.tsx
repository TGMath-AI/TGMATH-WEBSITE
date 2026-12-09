"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  Check,
  Download,
  FileText,
  LogOut,
  Mail,
  Newspaper,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import {
  defaultBoardMembers,
  defaultJobs,
  defaultMediaItems,
  defaultTenders,
  type AttachedDocument,
  type BoardMember,
  type JobOpening,
  type MediaItem,
  type TenderDocument,
  type TenderItem,
} from "@/lib/default-data";

type AdminTab = "tenders" | "careers" | "media" | "board" | "enquiries";

type AdminJob = JobOpening & { isActive?: boolean };

type EnquiryRow = {
  id: string;
  name: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
  created_at: string;
};

type ApplicationRow = {
  id: string;
  program: string;
  founder_first_name: string;
  founder_last_name: string;
  founder_email: string;
  founder_phone?: string;
  startup_name: string;
  startup_website?: string;
  startup_description?: string;
  hq_city?: string;
  product_name?: string;
  trl?: number;
  sector: string;
  raised_funding?: string;
  status: string;
  created_at: string;
};

type JobApplicationRow = {
  id: string;
  career_id?: string;
  job_title: string;
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  linkedin_url?: string;
  resume_url?: string;
  cover_note?: string;
  created_at: string;
};

export function AdminPortal() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("tenders");
  const [source, setSource] = useState<string>("loading");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Tenders state
  const [tenders, setTenders] = useState<TenderItem[]>(defaultTenders);
  const [tTitle, setTTitle] = useState("");
  const [tRef, setTRef] = useState("");
  const [tCloses, setTCloses] = useState("");
  const [tCategory, setTCategory] = useState<"active" | "previous">("active");
  const [tStatus, setTStatus] = useState<"Open" | "Closed" | "Awarded">("Open");
  const [tScope, setTScope] = useState("");
  const [tFiles, setTFiles] = useState<File[]>([]);

  // Careers state
  const [jobs, setJobs] = useState<AdminJob[]>(
    defaultJobs.map((j) => ({ ...j, isActive: true }))
  );
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [jTitle, setJTitle] = useState("");
  const [jDept, setJDept] = useState("Technology & Infrastructure");
  const [jLoc, setJLoc] = useState("Hyderabad (On-site)");
  const [jType, setJType] = useState("Full-time");
  const [jSummary, setJSummary] = useState("");
  const [jPublished, setJPublished] = useState(true);
  const [jFile, setJFile] = useState<File | null>(null);

  // Media state
  const [articles, setArticles] = useState<MediaItem[]>(defaultMediaItems);
  const [mediaQuery, setMediaQuery] = useState("");
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [mTitle, setMTitle] = useState("");
  const [mPub, setMPub] = useState("");
  const [mCat, setMCat] = useState<MediaItem["category"]>("Press Coverage");
  const [mDate, setMDate] = useState("");
  const [mSummary, setMSummary] = useState("");
  const [mExcerpt, setMExcerpt] = useState("");
  const [mUrl, setMUrl] = useState("");
  const [mImage, setMImage] = useState("");
  const [mImageFile, setMImageFile] = useState<File | null>(null);

  // Board state
  const [members, setMembers] = useState<BoardMember[]>(
    defaultBoardMembers.map((m, i) => ({ ...m, displayOrder: i + 1 }))
  );
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [bName, setBName] = useState("");
  const [bDesignation, setBDesignation] = useState("");
  const [bAffiliation, setBAffiliation] = useState("");
  const [bCategory, setBCategory] = useState("Director");
  const [bBio, setBBio] = useState("");
  const [bPhoto, setBPhoto] = useState("");
  const [bLogo, setBLogo] = useState("");
  const [bPhotoFile, setBPhotoFile] = useState<File | null>(null);
  const [bLogoFile, setBLogoFile] = useState<File | null>(null);

  // Enquiries & Applications state
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [jobApplications, setJobApplications] = useState<JobApplicationRow[]>([]);

  const [isBusy, setIsBusy] = useState(false);

  const loadAll = async () => {
    try {
      const [tRes, cRes, mRes, bRes, eRes, aRes, jaRes] = await Promise.all([
        fetch("/api/tenders"),
        fetch("/api/careers?all=true"),
        fetch("/api/news"),
        fetch("/api/board"),
        fetch("/api/contact"),
        fetch("/api/applications"),
        fetch("/api/careers/apply"),
      ]);

      if (tRes.ok) {
        const d = await tRes.json();
        setSource(d.source || "fallback");
        if (Array.isArray(d.tenders)) setTenders(d.tenders);
      }
      if (cRes.ok) {
        const d = await cRes.json();
        if (Array.isArray(d.careers)) setJobs(d.careers);
      }
      if (mRes.ok) {
        const d = await mRes.json();
        if (Array.isArray(d.articles)) setArticles(d.articles);
      }
      if (bRes.ok) {
        const d = await bRes.json();
        if (Array.isArray(d.members)) setMembers(d.members);
      }
      if (eRes.ok) {
        const d = await eRes.json();
        if (Array.isArray(d.enquiries)) setEnquiries(d.enquiries);
      }
      if (aRes.ok) {
        const d = await aRes.json();
        if (Array.isArray(d.applications)) setApplications(d.applications);
      }
      if (jaRes.ok) {
        const d = await jaRes.json();
        if (Array.isArray(d.jobApplications)) setJobApplications(d.jobApplications);
      }
    } catch {
      setSource("fallback");
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const notify = (msg: string) => {
    setErrorMsg(null);
    setFeedback(msg);
  };

  const fail = (err: unknown, fallback: string) => {
    setFeedback(null);
    setErrorMsg(err instanceof Error ? err.message : fallback);
  };

  // ---------------- TENDERS HANDLERS ----------------
  const uploadTenderPdf = async (tenderId: string, file: File): Promise<TenderDocument> => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("label", "Tender Notice / Related Document");
    const res = await fetch(`/api/tenders/${encodeURIComponent(tenderId)}/documents`, {
      method: "POST",
      body: fd,
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(err.error || "Failed to upload tender PDF.");
    }
    const payload = (await res.json()) as { document: TenderDocument };
    return payload.document;
  };

  const handlePublishTender = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tTitle.trim() || !tRef.trim() || !tScope.trim() || isBusy) return;
    setIsBusy(true);
    try {
      const res = await fetch("/api/tenders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: tTitle.trim(),
          ref: tRef.trim(),
          closes: tCloses.trim() || "TBD",
          category: tCategory,
          status: tCategory === "active" ? "Open" : tStatus === "Open" ? "Closed" : tStatus,
          scope: tScope.trim(),
        }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "Failed to publish tender.");
      }
      const { tender } = (await res.json()) as { tender: TenderItem };
      for (const f of tFiles) {
        tender.documents.push(await uploadTenderPdf(tender.id, f));
      }
      setTenders((prev) => [tender, ...prev]);
      setTTitle("");
      setTRef("");
      setTCloses("");
      setTScope("");
      setTFiles([]);
      notify(`Tender ${tender.ref} published.`);
    } catch (err) {
      fail(err, "Failed to publish tender.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleAttachTenderFiles = async (tenderId: string, fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    try {
      const docs: TenderDocument[] = [];
      for (const file of Array.from(fileList)) {
        docs.push(await uploadTenderPdf(tenderId, file));
      }
      setTenders((prev) =>
        prev.map((t) =>
          t.id === tenderId ? { ...t, documents: [...t.documents, ...docs] } : t
        )
      );
      notify(`Uploaded ${docs.length} tender PDF(s).`);
    } catch (err) {
      fail(err, "Failed to upload tender PDF.");
    }
  };

  const handleTenderStatus = async (
    tenderId: string,
    newStatus: "Open" | "Closed" | "Awarded"
  ) => {
    const newCategory = newStatus === "Open" ? "active" : "previous";
    try {
      const res = await fetch(`/api/tenders/${encodeURIComponent(tenderId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, category: newCategory }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "Failed to update tender status.");
      }
      setTenders((prev) =>
        prev.map((t) =>
          t.id === tenderId ? { ...t, status: newStatus, category: newCategory } : t
        )
      );
      notify("Tender status updated.");
    } catch (err) {
      fail(err, "Failed to update status.");
    }
  };

  const handleDeleteTender = async (tenderId: string) => {
    try {
      const res = await fetch(`/api/tenders/${encodeURIComponent(tenderId)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "Failed to delete tender.");
      }
      setTenders((prev) => prev.filter((t) => t.id !== tenderId));
      notify("Tender deleted.");
    } catch (err) {
      fail(err, "Failed to delete tender.");
    }
  };

  // ---------------- CAREERS HANDLERS ----------------
  const uploadJdPdf = async (jobId: string, file: File): Promise<AttachedDocument> => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(`/api/careers/${encodeURIComponent(jobId)}/documents`, {
      method: "POST",
      body: fd,
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(err.error || "Failed to upload JD PDF.");
    }
    const payload = (await res.json()) as { document: AttachedDocument };
    return payload.document;
  };

  const resetJobForm = () => {
    setEditingJobId(null);
    setJTitle("");
    setJDept("Technology & Infrastructure");
    setJLoc("Hyderabad (On-site)");
    setJType("Full-time");
    setJSummary("");
    setJPublished(true);
    setJFile(null);
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jTitle.trim() || !jSummary.trim() || isBusy) return;
    setIsBusy(true);
    try {
      if (editingJobId) {
        const res = await fetch(`/api/careers/${encodeURIComponent(editingJobId)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: jTitle.trim(),
            department: jDept,
            location: jLoc,
            type: jType,
            summary: jSummary.trim(),
            isActive: jPublished,
          }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(err.error || "Failed to update job.");
        }
        let doc: AttachedDocument | null = null;
        if (jFile) doc = await uploadJdPdf(editingJobId, jFile);
        setJobs((prev) =>
          prev.map((j) =>
            j.id === editingJobId
              ? {
                  ...j,
                  title: jTitle.trim(),
                  department: jDept,
                  location: jLoc,
                  type: jType,
                  summary: jSummary.trim(),
                  isActive: jPublished,
                  documents: doc ? [...j.documents, doc] : j.documents,
                }
              : j
          )
        );
        notify("Job opening updated.");
      } else {
        const res = await fetch("/api/careers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: jTitle.trim(),
            department: jDept,
            location: jLoc,
            type: jType,
            summary: jSummary.trim(),
            isActive: jPublished,
          }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(err.error || "Failed to create job.");
        }
        const { career } = (await res.json()) as { career: AdminJob };
        if (jFile) {
          career.documents.push(await uploadJdPdf(career.id, jFile));
        }
        setJobs((prev) => [career, ...prev]);
        notify("Job opening saved.");
      }
      resetJobForm();
    } catch (err) {
      fail(err, "Failed to save job.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleToggleJobPublished = async (job: AdminJob) => {
    const next = !(job.isActive ?? true);
    try {
      const res = await fetch(`/api/careers/${encodeURIComponent(job.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: next }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "Failed to update publish status.");
      }
      setJobs((prev) => prev.map((j) => (j.id === job.id ? { ...j, isActive: next } : j)));
      notify(next ? "Job published to public Careers page." : "Job moved to Draft.");
    } catch (err) {
      fail(err, "Failed to update job.");
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    try {
      const res = await fetch(`/api/careers/${encodeURIComponent(jobId)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "Failed to delete job.");
      }
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
      notify("Job opening deleted.");
    } catch (err) {
      fail(err, "Failed to delete job.");
    }
  };

  // ---------------- MEDIA HANDLERS ----------------
  const uploadMediaImage = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/news/upload", { method: "POST", body: fd });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(err.error || "Failed to upload image.");
    }
    const { url } = (await res.json()) as { url: string };
    return url;
  };

  const resetMediaForm = () => {
    setEditingArticleId(null);
    setMTitle("");
    setMPub("");
    setMCat("Press Coverage");
    setMDate("");
    setMSummary("");
    setMExcerpt("");
    setMUrl("");
    setMImage("");
    setMImageFile(null);
  };

  const handleSaveMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mTitle.trim() || !mPub.trim() || !mSummary.trim() || isBusy) return;
    setIsBusy(true);
    try {
      let finalImage = mImage.trim();
      if (mImageFile) {
        finalImage = await uploadMediaImage(mImageFile);
      }

      if (editingArticleId) {
        const res = await fetch(`/api/news/${encodeURIComponent(editingArticleId)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: mTitle.trim(),
            publication: mPub.trim(),
            category: mCat,
            date: mDate.trim(),
            summary: mSummary.trim(),
            excerpt: mExcerpt.trim() || mSummary.trim(),
            image: finalImage,
            url: mUrl.trim() || "#article",
          }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(err.error || "Failed to update article.");
        }
        setArticles((prev) =>
          prev.map((a) =>
            a.id === editingArticleId
              ? {
                  ...a,
                  title: mTitle.trim(),
                  publication: mPub.trim(),
                  category: mCat,
                  date: mDate.trim() || a.date,
                  summary: mSummary.trim(),
                  excerpt: mExcerpt.trim() || mSummary.trim(),
                  image: finalImage || undefined,
                  url: mUrl.trim() || "#article",
                }
              : a
          )
        );
        notify("Media article updated.");
      } else {
        const res = await fetch("/api/news", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: mTitle.trim(),
            publication: mPub.trim(),
            category: mCat,
            date: mDate.trim(),
            summary: mSummary.trim(),
            excerpt: mExcerpt.trim() || mSummary.trim(),
            image: finalImage,
            url: mUrl.trim() || "#article",
          }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(err.error || "Failed to create article.");
        }
        const { article } = (await res.json()) as { article: MediaItem };
        setArticles((prev) => [article, ...prev]);
        notify("Media article published.");
      }
      resetMediaForm();
    } catch (err) {
      fail(err, "Failed to save article.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleDeleteMedia = async (id: string) => {
    try {
      const res = await fetch(`/api/news/${encodeURIComponent(id)}`, { method: "DELETE" });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "Failed to delete article.");
      }
      setArticles((prev) => prev.filter((a) => a.id !== id));
      notify("Media article deleted.");
    } catch (err) {
      fail(err, "Failed to delete article.");
    }
  };

  // ---------------- BOARD HANDLERS ----------------
  const uploadBoardAsset = async (file: File, kind: "photo" | "logo"): Promise<string> => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("kind", kind);
    const res = await fetch("/api/board/upload", { method: "POST", body: fd });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(err.error || `Failed to upload ${kind}.`);
    }
    const { url } = (await res.json()) as { url: string };
    return url;
  };

  const resetBoardForm = () => {
    setEditingMemberId(null);
    setBName("");
    setBDesignation("");
    setBAffiliation("");
    setBCategory("Director");
    setBBio("");
    setBPhoto("");
    setBLogo("");
    setBPhotoFile(null);
    setBLogoFile(null);
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bName.trim() || !bDesignation.trim() || isBusy) return;
    setIsBusy(true);
    try {
      let finalPhoto = bPhoto.trim() || "/placeholder-user.jpg";
      let finalLogo = bLogo.trim();
      if (bPhotoFile) finalPhoto = await uploadBoardAsset(bPhotoFile, "photo");
      if (bLogoFile) finalLogo = await uploadBoardAsset(bLogoFile, "logo");

      if (editingMemberId) {
        const res = await fetch(`/api/board/${encodeURIComponent(editingMemberId)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: bName.trim(),
            designation: bDesignation.trim(),
            affiliation: bAffiliation.trim(),
            category: bCategory.trim(),
            bio: bBio.trim(),
            photo: finalPhoto,
            logo: finalLogo,
          }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(err.error || "Failed to update board member.");
        }
        setMembers((prev) =>
          prev.map((m) =>
            m.id === editingMemberId
              ? {
                  ...m,
                  name: bName.trim(),
                  designation: bDesignation.trim(),
                  affiliation: bAffiliation.trim(),
                  category: bCategory.trim(),
                  bio: bBio.trim(),
                  photo: finalPhoto,
                  logo: finalLogo || undefined,
                }
              : m
          )
        );
        notify("Board member updated.");
      } else {
        const nextOrder = members.length + 1;
        const res = await fetch("/api/board", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: bName.trim(),
            designation: bDesignation.trim(),
            affiliation: bAffiliation.trim(),
            category: bCategory.trim(),
            bio: bBio.trim(),
            photo: finalPhoto,
            logo: finalLogo,
            displayOrder: nextOrder,
          }),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(err.error || "Failed to add board member.");
        }
        const { member } = (await res.json()) as { member: BoardMember };
        setMembers((prev) => [...prev, member]);
        notify("Board member added.");
      }
      resetBoardForm();
    } catch (err) {
      fail(err, "Failed to save board member.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleMoveMember = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= members.length) return;
    const reordered = [...members];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);

    const updated = reordered.map((m, idx) => ({ ...m, displayOrder: idx + 1 }));
    setMembers(updated);

    try {
      await Promise.all(
        updated.map((m) =>
          m.id
            ? fetch(`/api/board/${encodeURIComponent(m.id)}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ displayOrder: m.displayOrder }),
              })
            : Promise.resolve()
        )
      );
      notify("Board member display order updated.");
    } catch (err) {
      fail(err, "Failed to update display order.");
    }
  };

  const handleDeleteMember = async (id: string) => {
    try {
      const res = await fetch(`/api/board/${encodeURIComponent(id)}`, { method: "DELETE" });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "Failed to remove board member.");
      }
      setMembers((prev) => prev.filter((m) => m.id !== id));
      notify("Board member removed.");
    } catch (err) {
      fail(err, "Failed to remove board member.");
    }
  };

  const filteredArticles = mediaQuery.trim()
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(mediaQuery.toLowerCase()) ||
          a.publication.toLowerCase().includes(mediaQuery.toLowerCase())
      )
    : articles;

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: "tenders", label: "Tenders", icon: <FileText className="w-4 h-4" /> },
    { id: "careers", label: "Careers", icon: <Briefcase className="w-4 h-4" /> },
    { id: "media", label: "Media / News", icon: <Newspaper className="w-4 h-4" /> },
    { id: "board", label: "Board of Directors", icon: <Users className="w-4 h-4" /> },
    { id: "enquiries", label: "Enquiries & Apps", icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-10">
      {/* Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-foreground/15 px-5 py-3 text-xs font-mono">
        <span>
          BACKEND STATUS:{" "}
          <strong className="uppercase">
            {source === "supabase" ? "Connected" : "Fallback Mode"}
          </strong>
        </span>
        <button
          type="button"
          onClick={async () => {
            await fetch("/api/admin/logout", { method: "POST" });
            router.refresh();
          }}
          className="inline-flex items-center gap-1.5 border border-foreground/20 px-3 py-1.5 hover:bg-foreground/5 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-foreground/10 pb-4">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setFeedback(null);
                setErrorMsg(null);
              }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-colors border ${
                active
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-muted-foreground border-foreground/15 hover:text-foreground"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {feedback && (
        <div className="border border-green-500/30 bg-green-500/5 px-4 py-3 text-sm text-green-700 dark:text-green-400">
          {feedback}
        </div>
      )}
      {errorMsg && (
        <div className="border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {errorMsg}
        </div>
      )}

      {/* ==================== TENDERS TAB ==================== */}
      {activeTab === "tenders" && (
        <div className="space-y-12">
          <form
            onSubmit={handlePublishTender}
            className="border border-foreground/15 bg-foreground/[0.02] p-6 lg:p-8 space-y-6"
          >
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <h2 className="font-display text-2xl">Publish New Tender &amp; Upload PDFs</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Tender Title *</label>
                <input
                  type="text"
                  required
                  value={tTitle}
                  onChange={(e) => setTTitle(e.target.value)}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Reference Number *</label>
                <input
                  type="text"
                  required
                  value={tRef}
                  onChange={(e) => setTRef(e.target.value)}
                  placeholder="MATH/TND/2026/03"
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Listing Section</label>
                <select
                  value={tCategory}
                  onChange={(e) => {
                    const val = e.target.value as "active" | "previous";
                    setTCategory(val);
                    setTStatus(val === "active" ? "Open" : "Closed");
                  }}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                >
                  <option value="active">Active Tenders</option>
                  <option value="previous">Previous Tenders</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Closing Date</label>
                <input
                  type="text"
                  value={tCloses}
                  onChange={(e) => setTCloses(e.target.value)}
                  placeholder="31 Jan 2027"
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Scope &amp; Details *</label>
              <textarea
                required
                rows={3}
                value={tScope}
                onChange={(e) => setTScope(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Attach Tender PDFs (stored in tender-documents bucket)
              </label>
              <label className="flex items-center justify-between gap-4 border border-dashed border-foreground/25 bg-background px-5 py-4 cursor-pointer">
                <span className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Upload className="w-4 h-4 text-foreground" />
                  {tFiles.length > 0
                    ? `${tFiles.length} PDF(s): ${tFiles.map((f) => f.name).join(", ")}`
                    : "Select PDF files (.pdf)"}
                </span>
                <input
                  type="file"
                  multiple
                  accept=".pdf,application/pdf"
                  className="sr-only"
                  onChange={(e) => setTFiles(Array.from(e.target.files ?? []))}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={isBusy}
              className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50"
            >
              {isBusy ? "Saving..." : "Publish Tender"}
            </button>
          </form>

          <div className="grid gap-px bg-foreground/10">
            {tenders.map((tender) => (
              <div key={tender.id} className="bg-background p-6 space-y-3">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-muted-foreground">{tender.ref}</span>
                    <h3 className="font-display text-xl">{tender.title}</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      value={tender.status}
                      onChange={(e) =>
                        void handleTenderStatus(
                          tender.id,
                          e.target.value as "Open" | "Closed" | "Awarded"
                        )
                      }
                      className="bg-background border border-foreground/20 px-3 py-1.5 text-xs font-mono"
                    >
                      <option value="Open">Open</option>
                      <option value="Closed">Closed</option>
                      <option value="Awarded">Awarded</option>
                    </select>
                    <label className="inline-flex items-center gap-1.5 text-xs border border-foreground/20 px-3 py-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      Upload PDF
                      <input
                        type="file"
                        multiple
                        accept=".pdf,application/pdf"
                        className="sr-only"
                        onChange={(e) => {
                          void handleAttachTenderFiles(tender.id, e.target.files);
                          e.target.value = "";
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => void handleDeleteTender(tender.id)}
                      className="inline-flex items-center gap-1 text-xs text-red-600 border border-red-500/30 px-3 py-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
                {tender.documents.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-foreground/10">
                    {tender.documents.map((doc) => (
                      <a
                        key={doc.id}
                        href={doc.url}
                        download={doc.fileName}
                        className="inline-flex items-center gap-1.5 text-xs border border-foreground/15 px-3 py-1"
                      >
                        {doc.fileName}
                        <Download className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== CAREERS TAB ==================== */}
      {activeTab === "careers" && (
        <div className="space-y-12">
          <form
            onSubmit={handleSaveJob}
            className="border border-foreground/15 bg-foreground/[0.02] p-6 lg:p-8 space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">
                {editingJobId ? "Edit Job Opening" : "Create Job Opening & Upload JD PDF"}
              </h2>
              {editingJobId && (
                <button
                  type="button"
                  onClick={resetJobForm}
                  className="text-xs underline text-muted-foreground"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Role Title *</label>
                <input
                  type="text"
                  required
                  value={jTitle}
                  onChange={(e) => setJTitle(e.target.value)}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Department</label>
                <select
                  value={jDept}
                  onChange={(e) => setJDept(e.target.value)}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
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
                  value={jLoc}
                  onChange={(e) => setJLoc(e.target.value)}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Employment Type</label>
                <select
                  value={jType}
                  onChange={(e) => setJType(e.target.value)}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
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
                value={jSummary}
                onChange={(e) => setJSummary(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={jPublished}
                  onChange={(e) => setJPublished(e.target.checked)}
                />
                Publish immediately to public Careers page
              </label>

              <label className="inline-flex items-center gap-2 text-xs border border-dashed border-foreground/25 px-4 py-2.5 cursor-pointer">
                <Upload className="w-4 h-4" />
                {jFile ? jFile.name : "Attach JD PDF (career-documents bucket)"}
                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  className="sr-only"
                  onChange={(e) => setJFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={isBusy}
              className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50"
            >
              {isBusy ? "Saving..." : editingJobId ? "Update Job" : "Save Job Opening"}
            </button>
          </form>

          <div className="grid gap-px bg-foreground/10">
            {jobs.map((job) => {
              const applicants = jobApplications.filter(
                (a) => a.career_id === job.id || a.job_title === job.title
              );
              return (
                <div key={job.id} className="bg-background p-6 space-y-5">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`font-mono text-[10px] uppercase px-2 py-0.5 ${
                            job.isActive !== false
                              ? "bg-foreground text-background"
                              : "border border-foreground/20 text-muted-foreground"
                          }`}
                        >
                          {job.isActive !== false ? "Published" : "Draft"}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">{job.department}</span>
                      </div>
                      <h3 className="font-display text-xl">{job.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {job.location} · {job.type} · {job.documents.length} JD PDF(s) · {applicants.length} Applicant(s)
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleToggleJobPublished(job)}
                        className="inline-flex items-center gap-1 text-xs border border-foreground/20 px-3 py-1.5"
                      >
                        <Check className="w-3.5 h-3.5" />
                        {job.isActive !== false ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingJobId(job.id);
                          setJTitle(job.title);
                          setJDept(job.department);
                          setJLoc(job.location);
                          setJType(job.type);
                          setJSummary(job.summary);
                          setJPublished(job.isActive !== false);
                        }}
                        className="inline-flex items-center gap-1 text-xs border border-foreground/20 px-3 py-1.5"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteJob(job.id)}
                        className="inline-flex items-center gap-1 text-xs text-red-600 border border-red-500/30 px-3 py-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>

                  {/* Applicants for this job */}
                  <div className="border-t border-foreground/10 pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-3">
                      Applicants ({applicants.length})
                    </p>
                    {applicants.length === 0 ? (
                      <p className="text-xs text-muted-foreground">
                        No applications received for this role yet.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {applicants.map((ja) => (
                          <div
                            key={ja.id}
                            className="border border-foreground/10 bg-foreground/[0.02] p-4 space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <p className="font-medium text-sm">{ja.applicant_name}</p>
                                <p className="text-xs text-muted-foreground">
                                  <a href={`mailto:${ja.applicant_email}`} className="underline">
                                    {ja.applicant_email}
                                  </a>{" "}
                                  ·{" "}
                                  <a href={`tel:${ja.applicant_phone}`} className="underline">
                                    {ja.applicant_phone}
                                  </a>{" "}
                                  · {new Date(ja.created_at).toLocaleDateString()}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                {ja.linkedin_url && (
                                  <a
                                    href={ja.linkedin_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-mono border border-foreground/20 px-2.5 py-1 hover:bg-foreground/5"
                                  >
                                    LinkedIn / Portfolio
                                  </a>
                                )}
                                {ja.resume_url && (
                                  <a
                                    href={ja.resume_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download
                                    className="inline-flex items-center gap-1 text-xs font-mono bg-foreground text-background px-3 py-1 hover:bg-foreground/90"
                                  >
                                    <Download className="w-3 h-3" />
                                    Download Resume
                                  </a>
                                )}
                              </div>
                            </div>
                            {ja.cover_note && (
                              <p className="text-xs text-foreground/85 leading-relaxed">
                                {ja.cover_note}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== MEDIA / NEWS TAB ==================== */}
      {activeTab === "media" && (
        <div className="space-y-12">
          <form
            onSubmit={handleSaveMedia}
            className="border border-foreground/15 bg-foreground/[0.02] p-6 lg:p-8 space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">
                {editingArticleId ? "Edit Media / Event Item" : "Add Media / Event Coverage"}
              </h2>
              {editingArticleId && (
                <button
                  type="button"
                  onClick={resetMediaForm}
                  className="text-xs underline text-muted-foreground"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Headline / Event Title *</label>
                <input
                  type="text"
                  required
                  value={mTitle}
                  onChange={(e) => setMTitle(e.target.value)}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Publication / Source *</label>
                <input
                  type="text"
                  required
                  value={mPub}
                  onChange={(e) => setMPub(e.target.value)}
                  placeholder="e.g. The Siasat Daily"
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={mCat}
                  onChange={(e) => setMCat(e.target.value as MediaItem["category"])}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                >
                  <option value="Press Coverage">Press Coverage</option>
                  <option value="Newspaper Articles">Newspaper Articles</option>
                  <option value="Media Mentions">Media Mentions</option>
                  <option value="News Publications">News Publications</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Date</label>
                <input
                  type="text"
                  value={mDate}
                  onChange={(e) => setMDate(e.target.value)}
                  placeholder="e.g. 28 Oct 2026"
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Article / External URL</label>
                <input
                  type="text"
                  value={mUrl}
                  onChange={(e) => setMUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Upload Image (media-images bucket) or URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={mImage}
                    onChange={(e) => setMImage(e.target.value)}
                    placeholder="/ai-saksham.jpeg or https://..."
                    className="flex-1 bg-background border border-foreground/20 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 text-xs border border-foreground/20 px-3 py-2 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    {mImageFile ? "Selected" : "Upload"}
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => setMImageFile(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Summary *</label>
              <textarea
                required
                rows={2}
                value={mSummary}
                onChange={(e) => setMSummary(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Detailed Excerpt</label>
              <textarea
                rows={2}
                value={mExcerpt}
                onChange={(e) => setMExcerpt(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isBusy}
              className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50"
            >
              {isBusy ? "Saving..." : editingArticleId ? "Update Article" : "Publish Article"}
            </button>
          </form>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-2xl">
                All Media &amp; Events ({filteredArticles.length})
              </h3>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={mediaQuery}
                  onChange={(e) => setMediaQuery(e.target.value)}
                  placeholder="Filter 50+ articles..."
                  className="w-full bg-background border border-foreground/20 pl-9 pr-4 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-px bg-foreground/10">
              {filteredArticles.map((item) => (
                <div
                  key={item.id}
                  className="bg-background p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase text-muted-foreground">
                      {item.publication} · {item.category} · {item.date}
                    </span>
                    <h4 className="font-display text-lg truncate">{item.title}</h4>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingArticleId(item.id);
                        setMTitle(item.title);
                        setMPub(item.publication);
                        setMCat(item.category);
                        setMDate(item.date);
                        setMSummary(item.summary);
                        setMExcerpt(item.excerpt);
                        setMUrl(item.url);
                        setMImage(item.image || "");
                      }}
                      className="inline-flex items-center gap-1 text-xs border border-foreground/20 px-3 py-1.5"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteMedia(item.id)}
                      className="inline-flex items-center gap-1 text-xs text-red-600 border border-red-500/30 px-3 py-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== BOARD OF DIRECTORS TAB ==================== */}
      {activeTab === "board" && (
        <div className="space-y-12">
          <form
            onSubmit={handleSaveMember}
            className="border border-foreground/15 bg-foreground/[0.02] p-6 lg:p-8 space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">
                {editingMemberId ? "Edit Board Member" : "Add Board Member"}
              </h2>
              {editingMemberId && (
                <button
                  type="button"
                  onClick={resetBoardForm}
                  className="text-xs underline text-muted-foreground"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={bName}
                  onChange={(e) => setBName(e.target.value)}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Designation *</label>
                <input
                  type="text"
                  required
                  value={bDesignation}
                  onChange={(e) => setBDesignation(e.target.value)}
                  placeholder="e.g. Chairperson — TG MATH"
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Affiliation</label>
                <input
                  type="text"
                  value={bAffiliation}
                  onChange={(e) => setBAffiliation(e.target.value)}
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category Badge</label>
                <input
                  type="text"
                  value={bCategory}
                  onChange={(e) => setBCategory(e.target.value)}
                  placeholder="Chairperson / Director / DST, GoI"
                  className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Photograph (4:5 aspect · board-assets bucket)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={bPhoto}
                    onChange={(e) => setBPhoto(e.target.value)}
                    placeholder="/placeholder-user.jpg"
                    className="flex-1 bg-background border border-foreground/20 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 text-xs border border-foreground/20 px-3 py-2 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    {bPhotoFile ? "Selected" : "Upload"}
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => setBPhotoFile(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Organization Logo (optional · board-assets bucket)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={bLogo}
                    onChange={(e) => setBLogo(e.target.value)}
                    placeholder="Optional logo URL"
                    className="flex-1 bg-background border border-foreground/20 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 text-xs border border-foreground/20 px-3 py-2 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    {bLogoFile ? "Selected" : "Upload"}
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => setBLogoFile(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Profile Bio</label>
              <textarea
                rows={3}
                value={bBio}
                onChange={(e) => setBBio(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isBusy}
              className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50"
            >
              {isBusy ? "Saving..." : editingMemberId ? "Update Member" : "Add Member"}
            </button>
          </form>

          <div className="grid gap-px bg-foreground/10">
            {members.map((m, idx) => (
              <div
                key={m.id || m.name}
                className="bg-background p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-xs text-muted-foreground w-6">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-12 h-14 object-cover border border-foreground/15 shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-display text-lg truncate">{m.name}</h4>
                    <p className="text-xs text-muted-foreground truncate">
                      {m.designation} · {m.affiliation}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => void handleMoveMember(idx, -1)}
                    className="p-2 border border-foreground/20 disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === members.length - 1}
                    onClick={() => void handleMoveMember(idx, 1)}
                    className="p-2 border border-foreground/20 disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingMemberId(m.id || null);
                      setBName(m.name);
                      setBDesignation(m.designation);
                      setBAffiliation(m.affiliation);
                      setBCategory(m.category);
                      setBBio(m.bio);
                      setBPhoto(m.photo);
                      setBLogo(m.logo || "");
                    }}
                    className="inline-flex items-center gap-1 text-xs border border-foreground/20 px-3 py-1.5"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  {m.id && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteMember(m.id!)}
                      className="inline-flex items-center gap-1 text-xs text-red-600 border border-red-500/30 px-3 py-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== ENQUIRIES & APPLICATIONS TAB ==================== */}
      {activeTab === "enquiries" && (
        <div className="space-y-12">
          <div>
            <h2 className="font-display text-2xl mb-4">
              Contact Us Enquiries ({enquiries.length})
            </h2>
            {enquiries.length === 0 ? (
              <p className="text-sm text-muted-foreground border border-foreground/10 p-6">
                No contact enquiries recorded yet.
              </p>
            ) : (
              <div className="grid gap-px bg-foreground/10">
                {enquiries.map((eq) => (
                  <div key={eq.id} className="bg-background p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium">
                        {eq.name} ({eq.email})
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {eq.topic} · {new Date(eq.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    {eq.organization && (
                      <p className="text-xs text-muted-foreground">{eq.organization}</p>
                    )}
                    <p className="text-sm text-foreground/90">{eq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-2xl mb-4">
              Job Applications ({jobApplications.length})
            </h2>
            {jobApplications.length === 0 ? (
              <p className="text-sm text-muted-foreground border border-foreground/10 p-6">
                No job applications recorded yet.
              </p>
            ) : (
              <div className="grid gap-px bg-foreground/10">
                {jobApplications.map((ja) => (
                  <div key={ja.id} className="bg-background p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl">{ja.applicant_name}</h3>
                        <p className="text-xs text-muted-foreground">
                          {ja.job_title} · {ja.applicant_email} · {ja.applicant_phone}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                        <span>{new Date(ja.created_at).toLocaleDateString()}</span>
                        {ja.resume_url && (
                          <a
                            href={ja.resume_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 border border-foreground/20 px-2.5 py-1 text-foreground hover:bg-foreground/5"
                          >
                            <Download className="w-3 h-3" />
                            Resume PDF
                          </a>
                        )}
                      </div>
                    </div>
                    {ja.linkedin_url && (
                      <p className="text-xs font-mono text-muted-foreground">
                        LinkedIn: {ja.linkedin_url}
                      </p>
                    )}
                    {ja.cover_note && (
                      <p className="text-sm text-foreground/85">{ja.cover_note}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-2xl mb-4">
              Program &amp; Co-Working Applications ({applications.length})
            </h2>
            {applications.length === 0 ? (
              <p className="text-sm text-muted-foreground border border-foreground/10 p-6">
                No applications recorded yet.
              </p>
            ) : (
              <div className="grid gap-px bg-foreground/10">
                {applications.map((app) => (
                  <div key={app.id} className="bg-background p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl">{app.startup_name}</h3>
                        <p className="text-xs text-muted-foreground">
                          {app.founder_first_name} {app.founder_last_name} · {app.founder_email}
                          {app.founder_phone ? ` · ${app.founder_phone}` : ""}
                        </p>
                      </div>
                      <div className="font-mono text-xs text-muted-foreground">
                        {app.program} · {app.sector || "AI/ML"}
                        {app.trl ? ` · TRL ${app.trl}` : ""} ·{" "}
                        {new Date(app.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    {app.startup_description && (
                      <p className="text-sm text-foreground/85">{app.startup_description}</p>
                    )}
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground font-mono">
                      {app.hq_city && <span>City: {app.hq_city}</span>}
                      {app.startup_website && <span>Web: {app.startup_website}</span>}
                      {app.product_name && <span>Product: {app.product_name}</span>}
                      {app.raised_funding && <span>Funding: {app.raised_funding}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
