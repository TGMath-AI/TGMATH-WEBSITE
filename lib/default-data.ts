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

export type MediaCategory =
  | "All"
  | "Press Coverage"
  | "Newspaper Articles"
  | "Media Mentions"
  | "News Publications";

export type MediaItem = {
  id: string;
  title: string;
  publication: string;
  category: Exclude<MediaCategory, "All">;
  date: string;
  summary: string;
  excerpt: string;
  image?: string;
  url: string;
};

export type BoardMember = {
  id?: string;
  name: string;
  designation: string;
  affiliation: string;
  category: string;
  bio: string;
  photo: string;
  logo?: string;
  displayOrder?: number;
};

export const defaultJobs: JobOpening[] = [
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

export const defaultTenders: TenderItem[] = [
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
    submissionEmail: "procurement@mat-hub.ai",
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
    submissionEmail: "procurement@mat-hub.ai",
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
    submissionEmail: "procurement@mat-hub.ai",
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
    submissionEmail: "procurement@mat-hub.ai",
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

export const defaultMediaItems: MediaItem[] = [
  {
    id: "siasat-ai-saksham-launch",
    title: "Telangana launches 'AI Saksham' to train govt employees in AI",
    publication: "The Siasat Daily",
    category: "Newspaper Articles",
    date: "28 Oct 2026",
    summary:
      "Telangana Deputy Chief Minister Mallu Bhatti Vikramarka launched the AI Saksham capacity-building initiative, run by TG MATH with support from the Planning Department, to train state government employees in responsible AI adoption.",
    excerpt:
      "Inaugurated at MCR HRD Institute in Hyderabad, AI Saksham equips government staff with practical AI skills for drafting reports, analyzing data, tracking public expenditure, and accelerating citizen grievance resolution while upholding strict data security guardrails.",
    image: "/ai-saksham.jpeg",
    url: "https://www.siasat.com/telangana-launches-ai-saksham-to-train-govt-employees-in-ai-3566251/",
  },
  {
    id: "math-roadshow-ai-healthcare",
    title: "AI Will Not Replace People in Healthcare — Making Healthcare AI Work in the Real World",
    publication: "TG MATH · LinkedIn",
    category: "Media Mentions",
    date: "2026",
    summary:
      "At the MATH Roadshow in collaboration with HyderabadMavericks and Global HealthX, leaders explored the diagnostics gap, clinical decision-making, mental health access, and drug discovery.",
    excerpt:
      "Healthcare professionals who know how to work with AI will help define the future of healthcare. CognitiveBotics (Udaya Dintyala) and Healix Engage (Varun Mallapragada) presented practical innovations, alongside panellists Kinjal Saxena, Sarvesh Singh, Dr Sonali Chaturvedi, and Amol Kodag, moderated by Pooja Vidyashankar.",
    image: "/healthcare.jpeg",
    url: "https://lnkd.in/gq-hi3TM",
  },
  {
    id: "the-hindu-global-ai-summit",
    title: "Hyderabad to host Global AI Summit; MATH Centre of Excellence highlighted",
    publication: "The Hindu",
    category: "Newspaper Articles",
    date: "08 Mar 2024",
    summary:
      "Coverage of Telangana's AI ecosystem roadmap and the inauguration of the Machine Learning & AI Technology Hub (MATH) at T-Hub.",
    excerpt:
      "The initiative brings together government, academia including IIIT Hyderabad and IIT Hyderabad, and startups to build cross-domain AI solutions and strengthen Telangana's AI infrastructure.",
    image: "/global-ai-summit.jpg",
    url: "https://www.thehindu.com/news/cities/Hyderabad/hyderabad-to-host-global-ai-summit-in-july/article67925643.ece",
  },
  {
    id: "telangana-today-mathack-2",
    title: "MATH, DST & T-Hub announce MATHack 2.0 in Hyderabad",
    publication: "Telangana Today",
    category: "Press Coverage",
    date: "2024",
    summary:
      "MATH, in partnership with DST and T-Hub, announced MATHack 2.0—a 36-hour AI-focused hackathon bringing builders together ahead of the Global AI Innovation Summit.",
    excerpt:
      "Participants built generative AI and machine learning prototypes addressing real-world public-sector and industry problem statements.",
    image: "/events/conference-panel.jpg",
    url: "https://telanganatoday.com/math-dst-t-hub-announces-mathack-2-0-in-hyderabad",
  },
  {
    id: "telangana-today-splink-pro",
    title: "MATH at T-Hub launches Splink Pro, India's first AI-led wellbeing platform",
    publication: "Telangana Today",
    category: "News Publications",
    date: "2024",
    summary:
      "MATH hosted the launch of Splink Pro, an AI-driven human performance and wellbeing platform combining cognition, nutrition, and movement insights.",
    excerpt:
      "The platform delivers personalized assessments targeting learning, focus, and fitness, showcasing applied AI innovation emerging from the MATH ecosystem.",
    image: "/events/awards-backdrop.jpg",
    url: "https://telanganatoday.com/math-at-t-hub-launches-splink-pro-indias-first-ai-led-wellbeing-platform",
  },
  {
    id: "nie-worlds-largest-hackathon",
    title: "World's largest hackathon in Hyderabad's T-Hub: Over 2,000 take part",
    publication: "The New Indian Express",
    category: "Press Coverage",
    date: "07 Sep 2024",
    summary:
      "Over 2,000 AI engineers, students, and startup builders participated in the mega AI hackathon hosted at T-Hub as part of the Global AI Summit initiatives.",
    excerpt:
      "The event challenged teams to design and deploy scalable AI/ML applications across healthcare, urban mobility, and civic governance.",
    image: "/mathhack.avif",
    url: "https://www.newindianexpress.com/cities/hyderabad/2024/Sep/07/worlds-largest-hackathon-in-hyderabads-t-hub-over-2000-take-part",
  },
];

export const defaultBoardMembers: BoardMember[] = [
  {
    id: "bod-1",
    name: "Shri Mallu Bhatti Vikramarka",
    designation: "Chairperson — TG MATH",
    affiliation: "Hon'ble Minister for Planning, Government of Telangana",
    category: "Chairperson",
    bio: "Provides strategic vision and institutional leadership as Chairperson of TG MATH AI Centre of Excellence under the Planning Department, Government of Telangana.",
    photo: "/placeholder-user.jpg",
  },
  {
    id: "bod-2",
    name: "Shri Gaurav Uppal, IAS",
    designation: "Vice-Chairperson — TG MATH",
    affiliation: "Principal Secretary / Secretary to Govt, Planning Department",
    category: "Vice-Chairperson",
    bio: "Oversees policy alignment, governance, and state-level AI ecosystem initiatives for TG MATH AI Centre of Excellence.",
    photo: "/placeholder-user.jpg",
  },
  {
    id: "bod-3",
    name: "Shri SK Meera",
    designation: "Director — TG MATH",
    affiliation: "Director, Planning Department, Government of Telangana",
    category: "Director",
    bio: "Guides planning, programme oversight, and institutional coordination across Government of Telangana initiatives.",
    photo: "/placeholder-user.jpg",
  },
  {
    id: "bod-4",
    name: "Shri Rufus Datham",
    designation: "Director — TG MATH",
    affiliation: "Director, Department of Economics and Statistics",
    category: "Director",
    bio: "Advises on data governance, public-sector statistical datasets, and evidence-driven AI initiatives at TG MATH.",
    photo: "/placeholder-user.jpg",
  },
  {
    id: "bod-5",
    name: "Smt. Pooja Vidyashankar",
    designation: "Managing Director & CEO — TG MATH",
    affiliation: "TG MATH AI Centre of Excellence",
    category: "Managing Director & CEO",
    bio: "Leads executive operations, startup acceleration, GPU/compute infrastructure enablement, and partner programmes at TG MATH.",
    photo: "/placeholder-user.jpg",
  },
  {
    id: "bod-6",
    name: "Representative from Department of Science & Technology (DST), Government of India",
    designation: "Nominee Director — TG MATH",
    affiliation: "Department of Science & Technology (DST), Government of India",
    category: "DST, GoI",
    bio: "Represents the Department of Science & Technology (GoI) under the NIDHI programme, guiding national incubation and innovation alignment.",
    photo: "/placeholder-user.jpg",
  },
];
