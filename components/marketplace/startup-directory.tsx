"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

type Startup = {
  name: string;
  sector?: string;
  description?: string;
  product?: string;
  founder?: string;
  businessModel?: string;
  subSector?: string;
  website?: string;
};

const startups: Startup[] = [
  {
    name: "DIBR Tech Private Limited",
    description:
      "Multi Cloud Data Digital Assistant (Autonomous Agent Analytics) — a deeptech B2B product.",
    product: "AnalyticsGPt io",
    founder: "Ranjan Relan",
    businessModel: "B2B",
    subSector: "Data Operations / Analytics",
    website: "https://agentanalytics.ai/",
  },
  {
    name: "Drut Technologies",
    description:
      "Founded in 2018 by a proven cloud data center development team, Drut Technologies is redefining data center efficiency through photonics and software-defined approaches, with an all-optical switch deployed at hyperscaler data centers, demonstrated PCIe-over-Photonics in 2020, and the Drut DynamicXcelerator Fabric platform now in its second generation.",
    product: "Fabric Interface Cards (iFIC, tFIC), Photonic Resource Unit (PRU), Drut Software Platform (DSP)",
    founder: "Jitender Miglani",
    businessModel: "B2B",
    subSector: "IT Infrastructure",
    website: "https://drut.io/",
  },
  {
    name: "Deep Element Information Technologies Private Limited",
    description:
      "Tejas is a vector search engine optimized for cost when the volume of data becomes high (higher than 100 million data points).",
    product: "Tejas Vector Search",
    founder: "Vishwajeet Singh",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://deepelement.ai/",
  },
  {
    name: "Deepnet Labs",
    description:
      "DeepSearch is a conversational dashboard and analytics platform that integrates structured and unstructured data from various sources, enabling natural language querying and intelligent co-pilot workflows to streamline analysis and deliver actionable insights.",
    product: "DeepSearch",
    founder: "Waeez Ahmed",
    businessModel: "B2B",
    subSector: "Enterprise, Data Operations",
    website: "https://deepnetlabs.com/",
  },
  {
    name: "Giggr Technologies Private Limited",
    description:
      "Provider of an enterprise collaboration platform for innovation management, fusing data, talent, materials, capital, and infrastructure with cognitive intelligence to help organize workforces and workplaces.",
    product: "Giggr",
    founder: "Siddharth Patel",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://www.giggr.app/",
  },
  {
    name: "Quipu",
    description:
      "An AI-powered unified data intelligence platform that contextualizes enterprise data with identity graphs, powering context-aware AI agents with secure data access and democratizing insights through natural language data discovery.",
    product: "Quipu",
    founder: "Naren Meadam",
    businessModel: "B2B",
    subSector: "Data Contextualisation",
    website: "http://www.thequipu.com/",
  },
  {
    name: "Ikonz Studios Private Limited",
    description:
      "Effortlessly generate video content for creators, agencies, and brands through a smart Q&A interface where they can request specific video content.",
    product: "Ikonz",
    founder: "Abhinav Varma",
    businessModel: "B2B",
    subSector: "Video Generation",
    website: "https://ikonz.club/",
  },
  {
    name: "Inception R & D Operations",
    description:
      "Utilizes AutoML to analyze e-commerce data and deliver real-time insights and recommendations through an inbuilt bot.",
    product: "Bicycle",
    founder: "Rajiv",
    businessModel: "B2B",
    subSector: "Data Analytics",
    website: "http://bicycleai.com",
  },
  {
    name: "NRI PelliGola",
    description: "AI matchmaker (webapp and mobile app) for Indian arranged marriages.",
    product: "NRI PelliGola",
    founder: "Santosh Tandrothu",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://nripelligola.com/",
  },
  {
    name: "Meeami Technologies",
    description:
      "Focuses on improving audio clarity, noise cancellation, personalized voice recognition, and spatial audio.",
    product: "MVNS",
    founder: "Naveen Krishna",
    businessModel: "B2B",
    subSector: "Audio",
    website: "https://www.meeamitech.com",
  },
  {
    name: "Meridian Data Labs",
    description:
      "Specializes in IoT data management, cloud migration, and data analytics solutions to enhance business operations and decision-making processes.",
    founder: "Soma Sekhar Vedantam",
    businessModel: "B2G, B2B2C",
    subSector: "IoT, AI, Geospatial",
    website: "https://www.meridiandatalabs.com/",
  },
  {
    name: "Metabrix Labs",
    description:
      "Generates 3D images from a single 2D picture or prompt, with applications in gaming and virtual try-ons.",
    product: "Ultron AI",
    founder: "Pratik",
    businessModel: "B2B2C",
    subSector: "3D Image Generation",
    website: "https://metabrixlab.com/",
  },
  {
    name: "Pascalcase Software Private Limited",
    description:
      "Builds SaaS products using AI and other Microsoft technologies such as Dynamics 365, Power Platform, and Azure.",
    product: "Pascalcase AI",
    founder: "Satish Reddy",
    businessModel: "B2B2C",
    subSector: "Image Generation",
    website: "https://pascalcase.ai/",
  },
  {
    name: "Predictml AIDATATech Pvt Ltd",
    description:
      "A document custom chatbot suite that lets users upload data and perform answer retrieval, plus an interview bot that prompts questions on a selected subject and adjusts difficulty based on answers.",
    product: "Chatbots",
    founder: "Prabha Sunder",
    businessModel: "B2C",
    subSector: "RPA",
    website: "https://www.predict-ml.ai/",
  },
  {
    name: "Pushpaktech Private Limited",
    description:
      "Object detection models with tracking and an application platform that deploys specific solutions through existing CCTV camera setups, typically in a week, over IP or analog cameras.",
  },
  {
    name: "Revrr Technologies Pvt Ltd",
    description:
      "RevSec provides end-to-end security for the generative AI era, including LLM monitoring and observability, real-time detection and alerting, and shadow AI discovery.",
    product: "RevSec",
    founder: "Jayanth Meka",
    businessModel: "B2B",
    subSector: "Security",
    website: "https://security.revrr.ai",
  },
  {
    name: "Setuserv Informatics Private Limited",
    description:
      "Builds Setubot (a ChatGPT-like assistant that reads PDFs, docs, and websites), Webextract (aggregates product reviews across 110+ e-commerce sites from 30 countries), and Pharmasignals (an AI-powered engine tracking pharmaceutical industry metrics in real time).",
    product: "Setu Bot, Pharma Signals, Web Extracts",
    founder: "Srikanth Reddy",
    subSector: "SaaS Platform",
    website: "https://www.setuserv.com",
  },
  {
    name: "Andromeida Maritime Solutions Private Limited",
    description:
      "Provides autonomous underwater robots; its Pool-Buddy is an artificially intelligent, human-friendly robot that cleans pools using nanomembranes for cleaning and water treatment.",
    product: "Pool Buddy",
    founder: "Siddhant Bajpai, Thomas Kuruvila",
    subSector: "Robotics & Drones",
    website: "http://www.andromeida.com/",
  },
  {
    name: "OnFinance AI",
    description:
      "NeoGPT, the flagship product, harnesses Generative AI to provide secure, explainable AI agents tailored for the BFSI industry, serving functions like equity research, credit underwriting, regulatory compliance, and wealth advisory for clients including NSE, HDFC Mutual Fund, and ICICI Bank.",
    product: "NeoGPT",
    founder: "Ashutosh",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "http://onfinance.ai/",
  },
  {
    name: "Devzery Technologies Pvt Ltd",
    description:
      "Building a single-click workflow automation tool for software testing at the API level, helping companies go live faster with a 99% bug-free rate.",
    product: "Devzery",
    founder: "Hemnaa Subburaj",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://www.devzery.com",
  },
  {
    name: "Qclairvoyance Quantum Labs Pvt Ltd",
    description:
      "A deep-tech startup developing next-generation applications that leverage post-Moore computing architectures, specifically quantum computing hardware.",
    product: "Quantum Application",
    founder: "Sai Shankar",
    businessModel: "B2B",
    subSector: "Bio Pharma",
    website: "https://qclairvoyance.com/",
  },
  {
    name: "Torqoise Technologies Private Limited",
    description:
      "An AI suite transforming the hospitality industry — optimizing pricing based on demand and seasonality, analyzing guest feedback, and automating bookings, ads, and outreach, alongside ESG scoring for hotels.",
    product: "Torqoise Agentic AI Suite for Hotels and Tourism",
    founder: "Kaustuv Basak",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://torqoise.com/",
  },
  {
    name: "Perceptyne Technologies Pvt Ltd",
    description:
      "Developer of dual-arm robots with 3D image sensors, articulate hands, and AI-enabled tactile sensing for applications such as product assembly, packaging, and machine tending.",
    product: "Dual Arm Robots",
    founder: "Jagga Raju",
    businessModel: "B2B",
    subSector: "Robotics & Drones",
    website: "https://www.perceptyne.com",
  },
  {
    name: "Agilean Solutions Private Limited",
    description:
      "ACTA is a virtual assistant that automates meeting minutes — recording conversations, taking notes, documenting action items, and creating summaries.",
    product: "Acta AI",
    founder: "BKP Sarma",
    businessModel: "B2B",
    subSector: "Business Intelligence",
    website: "https://acta.ai",
  },
  {
    name: "ARVIS Digital Labs Private Limited",
    description:
      "AutomatR is an end-to-end automation platform with a low-code, natural language designer that automates complex processes in minutes, with pre-built integrations into major apps.",
    product: "AutomatR",
    founder: "Venkateshwarlu Kakkireni",
    businessModel: "B2B",
    subSector: "Automated Programming",
    website: "https://automatr.tech/",
  },
  {
    name: "AppgoLive",
    description:
      "UtilBox is a mobile utility platform providing everyday utility apps as a one-stop solution, so users don't need to install separate apps.",
    product: "UtilBox",
    founder: "Shahshikanth Kulala",
    businessModel: "B2C",
    subSector: "IT Operations & Networking as a Service (NaaS)",
    website: "https://appgolive.io/",
  },
  {
    name: "Automaton AI Infosystem Private Limited",
    description:
      "A full-stack AI company building ADVIT Studio, a no-code, self-hosted AI Operations (DLOps/LLMOps) platform that speeds up model development with capabilities for data labeling, management, training, and serving.",
    product: "ADVIT Studio",
    founder: "Bhushan Muthiyan",
    businessModel: "B2B",
    subSector: "Deployment Platform",
    website: "https://automatonai.com/",
  },
  {
    name: "Bizmorphic Research",
    description:
      "Simplifies access to research papers, helping researchers and students efficiently find and summarize papers relevant to their needs.",
    product: "Wisemelon",
    founder: "Mayur",
    businessModel: "B2B2C",
    subSector: "LLM",
    website: "https://bizmorphic.com/",
  },
  {
    name: "Ciberts AI",
    description:
      "Builds data bots for business that collect data and apply AI algorithms to clean, analyze, visualize, and make decisions — covering language processing, cognitive analytics, fraud detection, customer support, and social media services.",
    product: "Cyber Security",
    founder: "Venkateswarulu Maddala",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://ciberts.ai/",
  },
  {
    name: "Digitalfabric Consulting Pvt Ltd",
    description:
      "A boutique research and enterprise governance consulting firm with expertise in ICT service management, digital business strategy, transformational marketing, and emerging technologies.",
    founder: "Ashwin Gaidhani",
    businessModel: "B2B",
    website: "https://digitalfabric.in/",
  },
  {
    name: "Etalogue Software Private Limited",
    description:
      "Offers a unique product experience covering all types of work management with minimal administration, with AI recommendations and actions for efficient work management.",
    product: "Etalogue",
    founder: "Shiva Rama Krishna Nyshadham",
    businessModel: "B2B2C",
    subSector: "Work Management",
    website: "https://www.etalogue.com/",
  },
  {
    name: "GenZ Technologies",
    description:
      "eLLMo is a private LLM equipped with Retrieval-Augmented Generation (RAG) that efficiently retrieves insights from unstructured data while maintaining client privacy, with advanced AI-powered search and multilingual support.",
    product: "eLLMo",
    founder: "Karthik Upadrasta",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "http://genzers.ai/",
  },
  {
    name: "HyperleapAI",
    description:
      "Offers a seamless AI integration platform with user-friendly tools that facilitate swift AI adoption, elevating productivity and fostering innovation across diverse industries.",
    product: "HyperleapAI",
    founder: "Gopi Krishna",
    businessModel: "B2B",
    subSector: "Business Intelligence",
    website: "https://hyperleap.ai",
  },
  {
    name: "KISAI Technologies Private Limited",
    description:
      "Kis.ai transforms how businesses create, deploy, and manage AI-powered applications, offering access to foundational models, training new models, fine-tuning open-source LLMs, and deterministic code generation.",
    product: "KIS.AI",
    founder: "Anand Prabhala",
    businessModel: "B2B",
    subSector: "ERP",
    website: "https://kis.ai",
  },
  {
    name: "LeverLattice Innovations Private Limited",
    description:
      "An easy-to-use AI automation platform for small businesses that handles model selection and training, seamlessly integrating AI into business processes to automate repetitive tasks and improve customer engagement.",
    product: "Vishwai.Ai",
    founder: "Sai Sharan",
    businessModel: "B2C",
    subSector: "AI / ML",
    website: "https://vishwa.ai/",
  },
  {
    name: "Nostradamus Technologies Private Limited",
    description:
      "Counsello AI is a SaaS platform that simplifies legal research and document drafting with smart search, summarization, Q&A, legal assistants, and automated drafting tools using NLP and generative AI.",
    product: "Counsello AI",
    founder: "Mallikarjuna",
    businessModel: "B2C",
    subSector: "Legal",
    website: "http://counsello.ai/",
  },
  {
    name: "Quadric Information Technology Pvt Ltd",
    description:
      "Trains an AI/ML model on financial reconciliation issues — comparing bank statements and financial records — to identify problems and suggest solutions, alongside a chatbot for finance teams.",
    product: "Clo Fast",
    founder: "Raghu Ram",
    businessModel: "B2B",
    subSector: "ERP (Enterprise Resource Planning)",
    website: "https://quadricit.com/",
  },
  {
    name: "Rava Digital Solutions Private Ltd",
    description: "Rava.ai is an AI-powered SaaS platform that enables go-to-market (GTM) strategies for businesses.",
    product: "Rava AI",
    founder: "Kiran Babu",
    businessModel: "B2B",
    subSector: "Marketing Tech",
    website: "https://rava.ai/",
  },
  {
    name: "Technocrats Horizons",
    description: "A resource management, knowledge base management, and employee onboarding platform.",
    founder: "Tarvinder Singh",
    businessModel: "B2B",
    subSector: "IT Services, B&FC, Home Care, Health Care, Education",
    website: "https://technocratshorizons.com/",
  },
  {
    name: "Flatmates",
    description: "AI application to find flatmates using user details and preferences.",
    product: "HomeMates AI",
    founder: "Didigam Pavan",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://flatmates.nhancio.com/",
  },
  {
    name: "Shayr Omnichannel Pvt Ltd",
    description:
      "Adya is an ONDC technology provider supporting enterprise customers like HUL, Canara Bank, HSBC, and Aditya Birla to launch apps on ONDC across retail, financial services, logistics, and mobility.",
    product: "Adya",
    founder: "Shayak Muzmuder",
    businessModel: "B2B",
    subSector: "Retail Tech",
    website: "https://adya.ai/",
  },
  {
    name: "Makonis AI Solutions Pvt Ltd",
    description:
      "MakoPlus streamlines appointment scheduling to optimize doctors' time and support documentation, giving patients direct digital access to health records, designed for easy tablet use in clinical environments.",
    product: "Mako Plus",
    founder: "Krishna Samanth Lella",
    businessModel: "B2B",
    subSector: "Electronic Health Records",
    website: "http://www.makonis.ai/",
  },
  {
    name: "Monitra Healthcare Private Limited",
    description: "Provides remote cardiac monitoring services.",
    product: "UpBeat",
    founder: "Aparna Bhogu, Ravi Bhogu",
    businessModel: "B2B",
    subSector: "Health Care",
    website: "http://www.monitrahealth.com/",
  },
  {
    name: "Salubrity Health",
    description:
      "A Discord chatbot that analyzes food photos to provide personalized nutrition insights, expert advice, and community support for those seeking healthier hair.",
    product: "Salubrity Health",
    founder: "K. Varun Kumar",
    businessModel: "B2B2C",
    subSector: "Wellness, Nutrition",
    website: "https://www.salubrityhealth.org/",
  },
  {
    name: "Set V Global Healthcare Technologies",
    description:
      "SETV.W AI integrates with existing medical imaging equipment to provide precise, real-time analysis and personalized treatment plans, reducing diagnostic errors and time for patients, doctors, and radiologists.",
    product: "SETV",
    founder: "Vaibhav Ram",
    businessModel: "B2B2C",
    subSector: "Medical Devices & Equipment",
  },
  {
    name: "Twilight IT Professionals Private Limited",
    description:
      "A behavioral health solution designed to support practitioners across settings in delivering whole-person care with minimal disruption to existing workflows.",
    product: "Doctorite",
    founder: "Rajani Kasu",
    subSector: "Behavioural Health",
    website: "https://www.doctorite.co/",
  },
  {
    name: "Vaidya Megha",
    description:
      "A healthcare technology company developing data-driven tools for clinical research, diagnostics, and patient management, with a presence in India and the United States across cloud, AI, and software solutions for healthcare.",
    product: "BI Mrigator",
    founder: "Y. Gopi Chand",
    businessModel: "B2B2C",
    subSector: "IT Consultancy",
    website: "https://vaidhyamegha.com",
  },
  {
    name: "Sunfox",
    description:
      "Developer of a portable ECG solution — a lightweight, pocket-sized device for the early detection and effective management of heart conditions.",
    founder: "Rajat Jain",
    businessModel: "B2C",
    subSector: "Medical Devices & Equipment",
    website: "https://sunfox.in/",
  },
  {
    name: "Devorks Solutions Pvt Ltd",
    description:
      "Spryple delivers affordable, simple HR solutions for SMEs across three products: Spryple Lite (mobile attendance with AI face recognition and payroll), Spryple HR (full employee lifecycle management), and Spryple CRM (field force tracking and reporting).",
    product: "SprypleHR",
    founder: "Venkateswarlu Boora",
    businessModel: "B2B",
    subSector: "HRMS & CRM / AI-enabled Attendance & Payroll System / Field Force Management",
    website: "http://www.spryple.com/",
  },
  {
    name: "Loop Reality Private Limited",
    description:
      "A high-volume hiring platform using games and video assessments; its product perspect.ai offers a mobile platform with AI proctoring capability without requiring any app download.",
    product: "perspect.ai",
    founder: "Jignesh",
    businessModel: "B2B",
    subSector: "Hiring",
    website: "http://perspect.ai/",
  },
  {
    name: "NicheBrains India Private Limited",
    description:
      "A consulting platform for SMEs, connecting them with experts such as independent consultants, freelance business experts, and CXO-level advisors.",
    product: "NicheBrains",
    founder: "Lakshmi Moorthy K",
    businessModel: "B2B",
    website: "https://www.nichebrains.ai/",
  },
  {
    name: "Providentia Labs Private Limited",
    description: "An AI-powered talent identification platform.",
    product: "AI.HYR",
    founder: "Nishtha Rohatgi",
    businessModel: "B2B",
    subSector: "Application Tracking System (ATS)",
    website: "https://aihyr.com/",
  },
  {
    name: "Hire plusplus",
    description:
      "A cloud-based applicant tracking system for the tech sector, using AI for applicant aggregation, shortlisting, and skills verification, with tools for sourcing, resume parsing, and interview tracking.",
    product: "Hire++",
    founder: "Piyush Raj Akhouri, Sravan Akhil Madira, Shobhit Prakash",
    businessModel: "B2B",
    subSector: "Application Tracking System (ATS)",
    website: "https://hireplusplus.com/",
  },
  {
    name: "Indo Euro Synchronisation Pvt Ltd",
    description: "Upskilling startup employees, students, and corporate employees between the ages of 12 and 35.",
    product: "AI School",
    founder: "Srinath Reddy Ganta",
    businessModel: "B2B, B2C",
    subSector: "Skilling",
    website: "https://indoeurosync.com/",
  },
  {
    name: "IL TalentFarm LLP",
    description:
      "An AI-enabled platform letting students solve industry-sourced problem statements with mentor support, generating insights that help employers make hiring decisions based on learning behaviour and personality traits.",
    product: "Talent Farm",
    founder: "Sudarsan Thyagarajan",
    businessModel: "B2B2C",
    subSector: "Upskilling",
    website: "https://www.talentfarm.ai/",
  },
  {
    name: "Naavi",
    description:
      "A personalized path engine for education and careers, guiding individuals based on their passion using data on education-related trajectories, similar to a navigation tool for career decisions.",
    product: "Naavi Network",
    founder: "Aditya AS",
    businessModel: "B2B2C",
    subSector: "Employability",
    website: "https://naavi.network/info/",
  },
  {
    name: "Supervised Learning AI Solutions OPC Pvt Ltd",
    description:
      "Started as an edutech company in 2018 training data science talent, now building an AI-based product for content creators and social media influencers under the brand Avani.ai.",
    product: "Growngage / GuageEngage",
    founder: "Prudhvi P",
    businessModel: "B2C",
    subSector: "Upskilling",
    website: "https://supervisedlearning.com/",
  },
  {
    name: "90Heal",
    description:
      "A mobile application focused on undergraduate student mental health and academics, tracking AI-generated reports for colleges, offering QPR support and mock interviews as part of an AI success coach package.",
    product: "90heal",
    founder: "Sumalatha Naredla",
    businessModel: "B2B2C",
    subSector: "Upskilling",
    website: "https://90heal.com/",
  },
  {
    name: "Smartail Private Limited",
    description:
      "DeepGrade is an AI product that grades handwritten student answer papers, extracting handwritten text and providing in-depth analysis across subjects like English, science, social studies, and math.",
    product: "Deepgrade",
    founder: "Aslam Sherieff Jahir Basha",
    businessModel: "B2B",
    website: "https://smartail.ai/",
  },
  {
    name: "August Devices India Private Limited",
    description:
      "Manufactures AI surveillance and conference cameras, along with other electronics manufacturing and AI-based software solutions.",
    product: "Alpha, Workspace",
    founder: "Surya Vamsi",
    businessModel: "B2B2C",
    subSector: "Computer Vision, Image Processing",
    website: "http://augusta.com/",
  },
  {
    name: "Deep Grid",
    description:
      "DeepGrid Semi designs and manufactures domain-specific accelerators for vision and AI edge applications, including the DGRID-SoC and RadarGrid, a non-contact predictive maintenance technology.",
    product: "RadarGrid",
    founder: "Aravind Prasad",
    businessModel: "B2B",
    subSector: "Semiconductor",
    website: "https://deepgrid.in/",
  },
  {
    name: "Edgeble AI Technologies Private Limited",
    description: "Pre-trained AI accelerator modules that enhance smart device speed and reliability for faster decision-making.",
    product: "Neural Compute Board",
    founder: "Jagannadha Sutradharudu Teki",
    businessModel: "B2B2C",
    subSector: "IT Infrastructure",
    website: "https://www.edgeble.ai/",
  },
  {
    name: "Vaow Energy Private Limited",
    description:
      "Advances the EV industry with predictive AI solutions for battery health monitoring, risk assessment, and maintenance predictions.",
    product: "VAOW Vehicle Intelligence Platform",
    founder: "Kshitij Anilkumar",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://vaow.in/",
  },
  {
    name: "Coral Innovations Pvt Ltd",
    description:
      "An AI-powered meter reading, billing, and bill optimization SaaS platform offering 100% accurate billing from any smartphone, letting consumers self-generate utility bills and get savings insights.",
    product: "Self Meter Read App",
    founder: "Sikernder Reddy",
    businessModel: "B2B",
    subSector: "Energy",
    website: "https://coralinnovations.in/",
  },
  {
    name: "Kaashyap Energy Infrastructures Private Limited",
    description:
      "Provider of infrastructure in the realms of environment and energy, specializing in water treatment and methane capture projects.",
    founder: "Kiran KK",
    businessModel: "B2B",
    subSector: "Clean Tech",
    website: "https://kaashyapenvergy.com/",
  },
  {
    name: "Powerics Private Limited",
    description:
      "Swaps silicon components for Gallium Nitride (GaN) in chargers, making them 50% smaller and 20% more energy efficient — India's first 65W GaN-based chargers designed and manufactured domestically.",
    product: "GAN Chargers",
    founder: "Sai Srinivas",
    businessModel: "B2C",
    subSector: "Energy",
    website: "https://powerics.in/",
  },
  {
    name: "ReNote AI Private Limited",
    description: "Makes a smart reusable notebook that converts handwritten notes to digital text.",
    product: "Renote",
    founder: "Suman",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://renote.ai/",
  },
  {
    name: "SmartTrak AI Technologies Private Limited",
    description: "Advanced AI to predict faults in equipment for solar power plants.",
    product: "PowerOptix",
    founder: "Bhagawan Gnanapa",
    businessModel: "B2B",
    subSector: "Renewable Energy",
    website: "https://www.smarttrak.co/",
  },
  {
    name: "TrayamBhu Tech Solutions Private Limited",
    description:
      "Provides blockchain-based traceability solutions for the agricultural supply chain, using autonomous robots to collect farm data and AI to deliver real-time insights, including end-to-end seed and food traceability.",
    product: "Trst01",
    founder: "Impan Prateek",
    businessModel: "B2B",
    subSector: "Climate Tech",
    website: "https://trst01.com/",
  },
  {
    name: "FIO Labs",
    description:
      "SpendWise gives SMBs an accessible AI-driven tool for optimizing spending with industry-specific insights, AI-powered expense analysis, and anomaly detection.",
    product: "SpendWise",
    founder: "Sunayana Pulusani",
    businessModel: "B2B",
    subSector: "Governance / RegTech",
    website: "https://fiolabs.ai/",
  },
  {
    name: "Fracty Financial Solutions Private Limited",
    description:
      "A fintech platform facilitating online transactions for fractional ownership of commercial real estate units, aggregating traditionally unregulated brokerage firms.",
    product: "Fracty",
    founder: "Praveen Gorakavi",
    businessModel: "B2C",
    subSector: "Crowdfunding",
    website: "http://www.fracty.in/",
  },
  {
    name: "ProFinTech Technologies Pvt Ltd",
    description:
      "Provider of AI and marketplace-based financial solutions for businesses, offering tailored financing solutions to help access capital for growth and manage day-to-day operations.",
    product: "Fintech",
    founder: "Amit Singh",
    businessModel: "B2B",
    subSector: "Credit / Loan",
    website: "http://profintech.in/",
  },
  {
    name: "Sunrisemitra Global Technologies",
    description:
      "Sunrisemitra AEPS is an Aadhaar-enabled payment system enhancing financial inclusion in rural areas, enabling cash withdrawals, deposits, and fund transfers through local merchants acting as banking facilitators.",
    product: "Sunrisemitra AEPS",
    founder: "Sai Krishna Chanda",
    businessModel: "B2B2C",
    subSector: "Banking",
    website: "http://sunrisemitra.com/",
  },
  {
    name: "RXR Solutions Pvt Ltd",
    description:
      "A real estate investment, development, and management firm focused on revitalizing commercial and residential properties with an emphasis on innovation and sustainable real estate solutions.",
    product: "RXR",
    founder: "Lakshmi NG",
    businessModel: "B2B",
    subSector: "Wealth Tech / Investment Tech; Credit / Lending",
    website: "https://rxr.com/our-company",
  },
  {
    name: "Zenflow Systems Pvt Ltd",
    description:
      "A platform for accounting firms to streamline services to multiple clients and automate tasks using an AI copilot.",
    product: "Toola",
    founder: "Manoj Raju Gokaraju",
    businessModel: "B2B",
    subSector: "Banking",
    website: "https://toola.finance/",
  },
  {
    name: "Advait Technology Labs Private Limited",
    description:
      "An AI-based funnel optimizer that integrates real-time customer interactions with a data warehouse, enabling personalized experiences at scale to launch, scale, and optimize marketing funnels.",
    product: "funnelpad.ai",
    founder: "Swaroop ESD",
    businessModel: "B2B",
    subSector: "Health Care",
    website: "https://advaitlabs.com/",
  },
  {
    name: "Eclatansys Information Private Limited",
    description:
      "An AI-powered digital marketing solution covering ad creation, performance analysis, spend prediction, and lead generation to reduce CPA and improve ROAS and lead quality.",
    product: "Eclatansys",
    founder: "Umapathi Sakirevupalle",
    businessModel: "B2B",
    subSector: "Marketing",
    website: "https://eclatansys.com/",
  },
  {
    name: "Piatrika Biosystems Pvt Ltd",
    description:
      "An online data-as-a-service platform for farmers, offering bioinformatics solutions, data science, data management, cloud infrastructure design, and digitization services.",
    product: "Piatrika",
    founder: "Phani Gopal Yarlagadda",
    businessModel: "B2C",
    subSector: "Food / Agriculture",
    website: "https://piatrika.com",
  },
  {
    name: "Jivica AI",
    description: "Automates medical coding, reducing costs and improving accuracy.",
    product: "Jivica",
    founder: "Anand Pavan Mandala",
    businessModel: "B2B",
    subSector: "Electronic Health Records",
    website: "https://jivica.ai/",
  },
  {
    name: "Leeza App",
    description: "Provides AI-powered early autism detection, therapy support, and caregiver training.",
    product: "Leeza.app",
    founder: "Mohammed Ibrahim Raza",
    businessModel: "B2C",
    subSector: "Diagnostics",
    website: "https://leeza.app/",
  },
  {
    name: "Ace Foundation – HearSight Audio Vision",
    description:
      "An AI-powered wearable device assisting visually impaired individuals with daily activities even without internet connectivity, using AI for object detection, text recognition, and voice command processing.",
    product: "HearSight",
    founder: "SV Krishnan",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://www.acesocial.org/",
  },
  {
    name: "Nagent.AI",
    description: "An agentic AI platform helping enterprises harness the power of AI agents.",
    product: "Nagent.AI",
    founder: "Pratap Behera",
    businessModel: "B2B",
    subSector: "Agentic AI",
    website: "https://nagent.ai",
  },
  {
    name: "Threel Technologies Private Limited",
    description:
      "AI-based location search for retail real estate leasing, enabling smooth, high-scale leasing transactions with AI-enabled features planned ahead.",
    product: "Lokation.in",
    founder: "Raghuram Pillarisetty",
    businessModel: "B2B",
    subSector: "Real Estate",
    website: "http://www.lokation.in/",
  },
  {
    name: "Proxzar IT Automation",
    description:
      "A technology-driven AI platform launched in 2018 on AWS with a B2B model for expert proxies, upgraded through deep learning and, by 2024, generative AI and custom AI model development.",
    product: "Proxzar.ai",
    founder: "Srikanth Thirumalasetti",
    businessModel: "B2B",
    subSector: "NLP",
    website: "https://proxzar.ai",
  },
  {
    name: "Edutechex",
    description:
      "A personalized path engine for education and careers, guiding individuals based on their passion using data on education-related trajectories and future transformations.",
    product: "NAAVI NETWORK",
    founder: "Ram K Aluru",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://www.edutechex.com",
  },
  {
    name: "Groat.io",
    description:
      "Transforms textbooks into AI-powered audio lessons and provides an AI-driven chatbot for instant doubt resolution.",
    product: "Groat.io",
    founder: "Sanket Sharma",
    businessModel: "B2C",
    subSector: "K-1 to K-12",
    website: "http://groat.io/",
  },
  {
    name: "PeoplePilot",
    description: "An AI-powered HR analytics platform providing actionable insights for strategic decision-making.",
    product: "Insights Generator",
    founder: "Vamshi Chinda",
    businessModel: "B2B",
    subSector: "Employee Engagement",
    website: "https://www.peoplepilot.io/",
  },
  {
    name: "Futurus FinACE",
    description:
      "FinACEverse automates accounting workflows, provides AI assistance, and ensures easy compliance with global standards.",
    product: "Fin(Ai)d",
    founder: "Deepthi Bobba",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "http://www.finace.io/",
  },
  {
    name: "Legal Byte",
    description: "Automates legal workflows in property transactions using AI.",
    product: "Legal Byte",
    founder: "Rajat R Achar",
    businessModel: "B2B",
    subSector: "Legal Tech",
    website: "https://www.legalbyte.ai/",
  },
];

type Tab = "Startups" | "Advertise";

const PAGE_SIZE = 6;

export function StartupDirectory() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("Startups");
  const [page, setPage] = useState(1);
  const [activeStartup, setActiveStartup] = useState<Startup | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return startups;
    return startups.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.sector?.toLowerCase().includes(q) ||
        s.description?.toLowerCase().includes(q)
    );
  }, [query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function handleQueryChange(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-1">
          {(["Startups", "Advertise"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                tab === t
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Startups" && (
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search startups…"
              className="w-full h-11 pl-11 pr-4 rounded-full border border-foreground/15 bg-background text-sm focus:outline-none focus:border-foreground/40 transition-colors"
            />
          </div>
        )}
      </div>

      {tab === "Startups" ? (
        <>
          <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((startup) => (
              <button
                key={startup.name}
                onClick={() => setActiveStartup(startup)}
                className="bg-background p-8 group hover:bg-foreground/[0.02] transition-colors flex flex-col text-left"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-lg bg-foreground/5 border border-foreground/10 flex items-center justify-center shrink-0">
                    <span className="font-display text-lg">{startup.name.charAt(0)}</span>
                  </div>
                  <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {startup.sector ?? "MATH Ecosystem"}
                  </span>
                </div>
                <h2 className="font-display text-xl mb-3">{startup.name}</h2>
                {startup.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {startup.description}
                  </p>
                )}
                <span className="mt-5 text-xs font-medium text-foreground/60 group-hover:text-foreground transition-colors">
                  View details →
                </span>
              </button>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-16">
              No startups match &ldquo;{query}&rdquo;.
            </p>
          )}

          {pageCount > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 h-9 rounded-full text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                Prev
              </button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${
                    n === currentPage
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                disabled={currentPage === pageCount}
                className="px-3 h-9 rounded-full text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                Next
              </button>
            </div>
          )}

          <p className="mt-6 text-sm text-muted-foreground text-center">
            Showing {paginated.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0}–
            {(currentPage - 1) * PAGE_SIZE + paginated.length} of {filtered.length} startups
            across the MATH marketplace. Company descriptions are editorial summaries, confirmed
            with each startup before publication.
          </p>
        </>
      ) : (
        <div className="border border-foreground/10 p-10 lg:p-16 text-center">
          <h3 className="font-display text-2xl mb-3">Advertise on the marketplace</h3>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Reach founders, mentors, and investors across the MATH ecosystem. Get in touch to list
            your startup or feature your product in the marketplace.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 h-12 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors mt-8"
          >
            Get in touch
          </a>
        </div>
      )}

      {activeStartup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-foreground/40 backdrop-blur-sm"
          onClick={() => setActiveStartup(null)}
        >
          <div
            className="relative bg-background w-full max-w-lg max-h-[85vh] overflow-y-auto p-8 lg:p-10 border border-foreground/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveStartup(null)}
              aria-label="Close"
              className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              {activeStartup.subSector ?? activeStartup.sector ?? "MATH Ecosystem"}
            </span>
            <h2 className="font-display text-2xl lg:text-3xl mt-3 pr-8">
              {activeStartup.name}
            </h2>

            {activeStartup.description && (
              <p className="text-sm text-muted-foreground leading-relaxed mt-5">
                {activeStartup.description}
              </p>
            )}

            {(activeStartup.product ||
              activeStartup.founder ||
              activeStartup.businessModel ||
              activeStartup.website) && (
              <dl className="mt-6 pt-6 border-t border-foreground/10 grid grid-cols-2 gap-x-6 gap-y-4">
                {activeStartup.product && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Product
                    </dt>
                    <dd className="text-sm mt-1">{activeStartup.product}</dd>
                  </div>
                )}
                {activeStartup.founder && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Founder
                    </dt>
                    <dd className="text-sm mt-1">{activeStartup.founder}</dd>
                  </div>
                )}
                {activeStartup.businessModel && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Business model
                    </dt>
                    <dd className="text-sm mt-1">{activeStartup.businessModel}</dd>
                  </div>
                )}
                {activeStartup.website && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Website
                    </dt>
                    <dd className="text-sm mt-1">
                      <a
                        href={activeStartup.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2 hover:text-foreground"
                      >
                        {activeStartup.website.replace(/^https?:\/\//, "")}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
