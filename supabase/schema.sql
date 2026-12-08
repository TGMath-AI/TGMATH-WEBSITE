-- =============================================================================
-- TG MATH AI Centre of Excellence — Supabase PostgreSQL Schema
-- Run this script in the Supabase SQL Editor to provision all tables,
-- indexes, RLS policies, storage bucket, and initial seed records.
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. Program & Co-Working Applications (/api/apply)
-- -----------------------------------------------------------------------------
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  program text not null default 'co-working',
  founder_first_name text not null,
  founder_last_name text default '',
  founder_email text not null,
  founder_phone text not null,
  founder_linkedin text default '',
  startup_name text not null,
  startup_website text default '',
  startup_description text not null,
  hq_city text default '',
  incorporated text default '',
  pitch_deck text default '',
  product_name text default '',
  product_description text default '',
  core_technology text default '',
  technology jsonb not null default '[]'::jsonb,
  trl integer default 1,
  test_report text default '',
  has_ip text default '',
  first_time_founder text default '',
  accomplishments text default '',
  num_founders text default '',
  team_size text default '',
  sector text default '',
  ideal_customer text default '',
  use_cases text default '',
  business_model jsonb not null default '[]'::jsonb,
  num_customers text default '',
  marquee_customers text default '',
  mrr text default '',
  annual_revenue text default '',
  raised_funding text default '',
  status text not null default 'submitted',
  created_at timestamptz not null default now()
);

create index if not exists idx_applications_created_at on public.applications (created_at desc);
create index if not exists idx_applications_program on public.applications (program);

-- -----------------------------------------------------------------------------
-- 2. Careers & Job Description Documents (/careers, /api/careers)
-- -----------------------------------------------------------------------------
create table if not exists public.careers (
  id text primary key,
  title text not null,
  department text not null,
  location text not null default 'Hyderabad (On-site)',
  employment_type text not null default 'Full-time',
  posted text not null,
  summary text not null,
  responsibilities jsonb not null default '[]'::jsonb,
  qualifications jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.career_documents (
  id text primary key,
  career_id text not null references public.careers (id) on delete cascade,
  file_name text not null,
  size_label text not null,
  storage_path text,
  public_url text not null,
  uploaded_at text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_career_documents_career_id on public.career_documents (career_id);

-- -----------------------------------------------------------------------------
-- 2b. Job Applications (/careers, /api/careers/apply)
-- -----------------------------------------------------------------------------
create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  career_id text default '',
  job_title text not null,
  applicant_name text not null,
  applicant_email text not null,
  applicant_phone text not null,
  linkedin_url text default '',
  resume_url text default '',
  cover_note text default '',
  status text not null default 'submitted',
  created_at timestamptz not null default now()
);

create index if not exists idx_job_applications_created_at on public.job_applications (created_at desc);

-- -----------------------------------------------------------------------------
-- 3. Tenders & Tender Documents (/tenders, /api/tenders)
-- -----------------------------------------------------------------------------
create table if not exists public.tenders (
  id text primary key,
  title text not null,
  ref_number text not null unique,
  published text not null,
  closes text not null,
  status text not null check (status in ('Open', 'Closed', 'Awarded')),
  category text not null check (category in ('active', 'previous')),
  scope text not null,
  submission_email text not null default 'procurement@mat-hub.ai',
  created_at timestamptz not null default now()
);

create table if not exists public.tender_documents (
  id text primary key,
  tender_id text not null references public.tenders (id) on delete cascade,
  file_name text not null,
  label text not null default 'Tender Notice / Related Document',
  size_label text not null,
  storage_path text,
  public_url text not null,
  uploaded_at text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_tender_documents_tender_id on public.tender_documents (tender_id);

-- -----------------------------------------------------------------------------
-- 4. Media / In the News (/media, /api/news)
-- -----------------------------------------------------------------------------
create table if not exists public.news_articles (
  id text primary key,
  title text not null,
  publication text not null,
  category text not null check (
    category in ('Press Coverage', 'Newspaper Articles', 'Media Mentions', 'News Publications')
  ),
  published_date text not null,
  summary text not null,
  excerpt text not null,
  image_url text,
  article_url text not null,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 5. Board of Directors (/board-of-directors, /api/board)
-- -----------------------------------------------------------------------------
create table if not exists public.board_members (
  id text primary key,
  name text not null,
  designation text not null,
  affiliation text not null,
  category text not null,
  bio text not null,
  photo_url text not null default '/placeholder-user.jpg',
  logo_url text default '',
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 6. Contact Enquiries (/api/contact)
-- -----------------------------------------------------------------------------
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  organization text default '',
  topic text default 'General Enquiry',
  message text not null,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 6b. Admin Users (/api/admin/login) — salted scrypt password hashes
-- -----------------------------------------------------------------------------
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  password_hash text not null,
  role text not null default 'admin',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 7. Dedicated Supabase Storage Buckets
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values
  ('tender-documents', 'tender-documents', true),
  ('career-documents', 'career-documents', true),
  ('media-images', 'media-images', true),
  ('board-assets', 'board-assets', true)
on conflict (id) do nothing;

-- Public read access for uploaded files across all dedicated buckets
drop policy if exists "Public read access for documents" on storage.objects;
drop policy if exists "Public read access for TG MATH storage" on storage.objects;
create policy "Public read access for TG MATH storage"
  on storage.objects for select
  using (bucket_id in ('tender-documents', 'career-documents', 'media-images', 'board-assets'));

-- -----------------------------------------------------------------------------
-- 8. Row Level Security (public read for public tables; writes via server key)
-- -----------------------------------------------------------------------------
alter table public.applications enable row level security;
alter table public.careers enable row level security;
alter table public.career_documents enable row level security;
alter table public.job_applications enable row level security;
alter table public.tenders enable row level security;
alter table public.tender_documents enable row level security;
alter table public.news_articles enable row level security;
alter table public.board_members enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "Public read careers" on public.careers;
create policy "Public read careers" on public.careers for select using (true);

drop policy if exists "Public read career_documents" on public.career_documents;
create policy "Public read career_documents" on public.career_documents for select using (true);

drop policy if exists "Public read tenders" on public.tenders;
create policy "Public read tenders" on public.tenders for select using (true);

drop policy if exists "Public read tender_documents" on public.tender_documents;
create policy "Public read tender_documents" on public.tender_documents for select using (true);

drop policy if exists "Public read news_articles" on public.news_articles;
create policy "Public read news_articles" on public.news_articles for select using (true);

drop policy if exists "Public read board_members" on public.board_members;
create policy "Public read board_members" on public.board_members for select using (true);

-- -----------------------------------------------------------------------------
-- 9. Initial Seed Data
-- -----------------------------------------------------------------------------
insert into public.board_members (id, name, designation, affiliation, category, bio, photo_url, display_order)
values
  ('bod-1', 'Shri Mallu Bhatti Vikramarka', 'Chairperson — TG MATH', 'Hon''ble Minister for Planning, Government of Telangana', 'Chairperson', 'Provides strategic vision and institutional leadership as Chairperson of TG MATH AI Centre of Excellence under the Planning Department, Government of Telangana.', '/bd-1.jpeg', 1),
  ('bod-2', 'Shri Gaurav Uppal, IAS', 'Vice-Chairperson — TG MATH', 'Principal Secretary / Secretary to Govt, Planning Department', 'Vice-Chairperson', 'Oversees policy alignment, governance, and state-level AI ecosystem initiatives for TG MATH AI Centre of Excellence.', '/bd-2.jpeg', 2),
  ('bod-3', 'Shri SK Meera', 'Director — TG MATH', 'Director, Planning Department, Government of Telangana', 'Director', 'Guides planning, programme oversight, and institutional coordination across Government of Telangana initiatives.', '/placeholder-user.jpg', 3),
  ('bod-4', 'Shri Rufus Datham', 'Director — TG MATH', 'Director, Department of Economics and Statistics', 'Director', 'Advises on data governance, public-sector statistical datasets, and evidence-driven AI initiatives at TG MATH.', '/placeholder-user.jpg', 4),
  ('bod-5', 'Smt. Pooja Vidyashankar', 'Managing Director & CEO — TG MATH', 'TG MATH AI Centre of Excellence', 'Managing Director & CEO', 'Leads executive operations, startup acceleration, GPU/compute infrastructure enablement, and partner programmes at TG MATH.', '/bd-5.jpeg', 5),
  ('bod-6', 'Representative from Department of Science & Technology (DST), Government of India', 'Nominee Director — TG MATH', 'Department of Science & Technology (DST), Government of India', 'DST, GoI', 'Represents the Department of Science & Technology (GoI) under the NIDHI programme, guiding national incubation and innovation alignment.', '/placeholder-user.jpg', 6)
on conflict (id) do nothing;

insert into public.careers (id, title, department, location, employment_type, posted, summary, responsibilities, qualifications)
values
  (
    'lead-ai-ml-architect',
    'Lead AI/ML Solutions Architect',
    'Technology & Infrastructure',
    'Hyderabad (On-site)',
    'Full-time',
    '20 Nov 2026',
    'Lead GPU cluster architecture, model optimization, and technical mentorship for AI-first startups incubated at TG MATH AI Centre of Excellence.',
    '["Design scalable MLOps, training, and inference pipelines for cohort startups.","Advise founders on foundation model fine-tuning, RAG architectures, and evaluation.","Coordinate cloud and GPU compute allocations with AWS, Google Cloud, Azure, and domestic GPU partners."]'::jsonb,
    '["6+ years of experience building production ML/AI systems and distributed compute infrastructure.","Hands-on expertise with PyTorch, CUDA/GPU optimization, and Kubernetes.","Strong communication skills for mentoring technical founders and enterprise partners."]'::jsonb
  ),
  (
    'program-manager-incubation',
    'Program Manager — AI Incubation',
    'Programs & Ecosystem',
    'Hyderabad (On-site)',
    'Full-time',
    '25 Nov 2026',
    'Manage flagship acceleration cohorts including MATH Nuage and corporate innovation challenges, connecting startups with mentors and investors.',
    '["Own end-to-end execution of startup selection, onboarding, and demo days.","Curate AI masterclasses, mentor office hours, and enterprise pilot engagements.","Track cohort milestones and impact reporting for the Planning Department and DST NIDHI."]'::jsonb,
    '["4+ years in startup incubation, venture ecosystem management, or technology consulting.","Proven track record running multi-stakeholder programmes with government or enterprise partners.","Bachelor''s or Master''s degree in Engineering, Management, or a related field."]'::jsonb
  ),
  (
    'data-platform-engineer',
    'Data Platform Engineer (Data Lake)',
    'Platforms & Data Lake',
    'Hyderabad (Hybrid)',
    'Full-time',
    '01 Dec 2026',
    'Build and maintain curated public and domain datasets for the TG MATH Data Lake platform serving startups, researchers, and government pilots.',
    '["Architect ingestion, anonymization, and governance pipelines for multi-modal datasets.","Collaborate with academic researchers and startups to publish benchmark datasets.","Ensure data security, access control, and compliance with national data governance standards."]'::jsonb,
    '["3+ years in data engineering with Python, Spark/DuckDB, and cloud object storage.","Experience with dataset versioning, metadata catalogues, and API access layers."]'::jsonb
  )
on conflict (id) do nothing;

insert into public.career_documents (id, career_id, file_name, size_label, public_url, uploaded_at)
values
  ('jd-1', 'lead-ai-ml-architect', 'jd-ai-ml-architect.pdf', 'Official JD · PDF', '/docs/jd-ai-ml-architect.pdf', '20 Nov 2026'),
  ('jd-2', 'program-manager-incubation', 'jd-program-manager.pdf', 'Official JD · PDF', '/docs/jd-program-manager.pdf', '25 Nov 2026'),
  ('jd-3', 'data-platform-engineer', 'jd-data-engineer.pdf', 'Official JD · PDF', '/docs/jd-data-engineer.pdf', '01 Dec 2026')
on conflict (id) do nothing;

insert into public.tenders (id, title, ref_number, published, closes, status, category, scope, submission_email)
values
  ('tnd-2026-01', 'Supply & Installation of GPU Compute Infrastructure', 'MATH/TND/2026/01', '15 Nov 2026', '20 Dec 2026', 'Open', 'active', 'Supply, installation, commissioning, and 3-year comprehensive AMC of enterprise GPU compute nodes, high-speed interconnect, and storage at TG MATH, T-Hub Phase 2, Hyderabad.', 'procurement@mat-hub.ai'),
  ('tnd-2026-02', 'Empanelment of AI/ML Mentors & Subject Matter Experts', 'MATH/TND/2026/02', '01 Dec 2026', '10 Jan 2027', 'Open', 'active', 'Empanelment of domain experts in Generative AI, Healthcare AI, Computer Vision, and MLOps for startup mentorship, cohort masterclasses, and technical evaluations.', 'procurement@mat-hub.ai'),
  ('tnd-2025-07', 'Co-working Space Interior Fit-out', 'MATH/TND/2025/07', '02 Aug 2025', '30 Aug 2025', 'Closed', 'previous', 'Design, civil, electrical, and acoustic interior fit-out for TG MATH AI Centre of Excellence co-working floor at T-Hub, Hyderabad.', 'procurement@mat-hub.ai'),
  ('tnd-2025-04', 'Data Lake Platform — Cloud Services Partner', 'MATH/TND/2025/04', '10 Apr 2025', '05 May 2025', 'Awarded', 'previous', 'Selection of cloud infrastructure and managed storage partner for hosting the TG MATH Data Lake platform.', 'procurement@mat-hub.ai')
on conflict (id) do nothing;

insert into public.tender_documents (id, tender_id, file_name, label, size_label, public_url, uploaded_at)
values
  ('tdoc-1', 'tnd-2026-01', 'tender-gpu-compute-2026-01.pdf', 'Tender Notice & RFP', 'Official Notice · PDF', '/docs/tender-gpu-compute-2026-01.pdf', '15 Nov 2026'),
  ('tdoc-2', 'tnd-2026-02', 'tender-ai-mentors-2026-02.pdf', 'Empanelment Notice', 'Official Notice · PDF', '/docs/tender-ai-mentors-2026-02.pdf', '01 Dec 2026'),
  ('tdoc-3', 'tnd-2025-07', 'tender-coworking-2025-07.pdf', 'Tender Notice (Archived)', 'Archived · PDF', '/docs/tender-coworking-2025-07.pdf', '02 Aug 2025'),
  ('tdoc-4', 'tnd-2025-04', 'tender-datalake-2025-04.pdf', 'Tender Notice & Award Summary', 'Archived · PDF', '/docs/tender-datalake-2025-04.pdf', '10 Apr 2025')
on conflict (id) do nothing;

insert into public.news_articles (id, title, publication, category, published_date, summary, excerpt, image_url, article_url, display_order)
values
  ('siasat-ai-saksham-launch', 'Telangana launches ''AI Saksham'' to train govt employees in AI', 'The Siasat Daily', 'Newspaper Articles', '28 Oct 2026', 'Telangana Deputy Chief Minister Mallu Bhatti Vikramarka launched the AI Saksham capacity-building initiative, run by TG MATH with support from the Planning Department, to train state government employees in responsible AI adoption.', 'Inaugurated at MCR HRD Institute in Hyderabad, AI Saksham equips government staff with practical AI skills for drafting reports, analyzing data, tracking public expenditure, and accelerating citizen grievance resolution while upholding strict data security guardrails.', '/ai-saksham.jpeg', 'https://www.siasat.com/telangana-launches-ai-saksham-to-train-govt-employees-in-ai-3566251/', 1),
  ('math-roadshow-ai-healthcare', 'AI Will Not Replace People in Healthcare — Making Healthcare AI Work in the Real World', 'TG MATH · LinkedIn', 'Media Mentions', '2026', 'At the MATH Roadshow in collaboration with HyderabadMavericks and Global HealthX, leaders explored the diagnostics gap, clinical decision-making, mental health access, and drug discovery.', 'Healthcare professionals who know how to work with AI will help define the future of healthcare. CognitiveBotics (Udaya Dintyala) and Healix Engage (Varun Mallapragada) presented practical innovations, alongside panellists Kinjal Saxena, Sarvesh Singh, Dr Sonali Chaturvedi, and Amol Kodag, moderated by Pooja Vidyashankar.', '/healthcare.jpeg', 'https://lnkd.in/gq-hi3TM', 2),
  ('the-hindu-global-ai-summit', 'Hyderabad to host Global AI Summit; MATH Centre of Excellence highlighted', 'The Hindu', 'Newspaper Articles', '08 Mar 2024', 'Coverage of Telangana''s AI ecosystem roadmap and the inauguration of the Machine Learning & AI Technology Hub (MATH) at T-Hub.', 'The initiative brings together government, academia including IIIT Hyderabad and IIT Hyderabad, and startups to build cross-domain AI solutions and strengthen Telangana''s AI infrastructure.', '/global-ai-summit.jpg', 'https://www.thehindu.com/news/cities/Hyderabad/hyderabad-to-host-global-ai-summit-in-july/article67925643.ece', 3),
  ('telangana-today-mathack-2', 'MATH, DST & T-Hub announce MATHack 2.0 in Hyderabad', 'Telangana Today', 'Press Coverage', '2024', 'MATH, in partnership with DST and T-Hub, announced MATHack 2.0—a 36-hour AI-focused hackathon bringing builders together ahead of the Global AI Innovation Summit.', 'Participants built generative AI and machine learning prototypes addressing real-world public-sector and industry problem statements.', '/events/conference-panel.jpg', 'https://telanganatoday.com/math-dst-t-hub-announces-mathack-2-0-in-hyderabad', 4),
  ('telangana-today-splink-pro', 'MATH at T-Hub launches Splink Pro, India''s first AI-led wellbeing platform', 'Telangana Today', 'News Publications', '2024', 'MATH hosted the launch of Splink Pro, an AI-driven human performance and wellbeing platform combining cognition, nutrition, and movement insights.', 'The platform delivers personalized assessments targeting learning, focus, and fitness, showcasing applied AI innovation emerging from the MATH ecosystem.', '/events/awards-backdrop.jpg', 'https://telanganatoday.com/math-at-t-hub-launches-splink-pro-indias-first-ai-led-wellbeing-platform', 5),
  ('nie-worlds-largest-hackathon', 'World''s largest hackathon in Hyderabad''s T-Hub: Over 2,000 take part', 'The New Indian Express', 'Press Coverage', '07 Sep 2024', 'Over 2,000 AI engineers, students, and startup builders participated in the mega AI hackathon hosted at T-Hub as part of the Global AI Summit initiatives.', 'The event challenged teams to design and deploy scalable AI/ML applications across healthcare, urban mobility, and civic governance.', '/mathhack.avif', 'https://www.newindianexpress.com/cities/hyderabad/2024/Sep/07/worlds-largest-hackathon-in-hyderabads-t-hub-over-2000-take-part', 6)
on conflict (id) do nothing;
