// file: lib/data.ts

// --- NAVIGATION DATA ---
export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

// --- SKILLS / CORE COMPETENCIES DATA ---
export const skillsData = [
  "Talent Acquisition & Recruitment",
  "Clinical & Industrial Assessment",
  "Psychological Counseling",
  "Learning & People Development",
  "Employee Relations & Engagement", // Menggambarkan kemampuan menangani konflik internal
  "Performance Appraisal Systems",
  "HR Automation & Digitalization",
];

// --- SERVICES DATA ---
// iconName merujuk ke nama icon dari lucide-react (resolved di Services.tsx)
export const servicesData = [
  {
    iconName: "Briefcase",
    title: "HR Consulting & Systems",
    desc: "Designing tailored SOPs, digitizing workflows, and building scalable organizational structures for sustained growth.",
  },
  {
    iconName: "ClipboardList",
    title: "Corporate Assessment",
    desc: "Executing comprehensive assessments for employee potential reviews, promotion assessments, and leadership succession planning.",
  },
  {
    iconName: "Users",
    title: "Talent Acquisition",
    desc: "Executing recruitment processes, targeted headhunting, and strategic talent sourcing to secure top-tier professionals.",
  },
  {
    iconName: "LineChart",
    title: "People Development",
    desc: "Facilitating targeted training programs, coaching, and performance management strategies to boost employee engagement and retention.",
  },
  {
    iconName: "Brain",
    title: "Clinical Counseling",
    desc: "Providing professional psychological support to help individuals to navigate personal challenges, manage stress, and build mental resilience."
    ,
  },
  {
    iconName: "GraduationCap",
    title: "Academic Assessment",
    desc: "Providing IQ tests, school readiness assessments, talent mapping, and academic major selection to guide students' futures.",
  },
];

// --- FEATURED PROJECTS DATA ---
export const projectsData = [
  {
    title: "Internal Human Resource Information System (HRIS)",
    subtitle: "Tamtech International",
    year: "2026",
    status: "Live",
    logo: "/images/logos/tamtech-international-logo.jpg",
    description:
      "Designed, built, and deployed a comprehensive full-stack HRIS to digitize and centralize the entire HR operations lifecycle. The system replaced scattered spreadsheets and manual workflows, providing real-time workforce analytics, automated compliance alerts, and a dedicated Executive Dashboard for C-Level. Built end-to-end as a solo initiative.",
    highlights: [
      { label: "Employees Managed", value: "70+" },
      { label: "Core Modules", value: "9" },
      { label: "Manual Process Reduced", value: "~70%" },
    ],
    features: [
      "HR Analytics Dashboard with Workforce Insights",
      "Recruitment Pipeline & Candidate Database with automated status sync",
      "Employee Master Data with CSV bulk import/export & cascade operations",
      "Time-Off Management with configurable leave types, approval, & balance",
      "360 Degree Performance Review system with multi-period scoring & feedback",
      "Payroll Master with salary breakdown, schedule alerts & readiness checklist",
      "Asset Tracking for company device handover & offboarding audit",
      "Contract Lifecycle (PKWT/PKWTT) with expiry alerts & compliance monitoring",
      "Audit Logs: append-only journal for data governance & forensic tracing",
      "Password-protected Executive Dashboard for C-Level",
      "Overtime Management (ESS) with multi-tier approval, actual hour review, & force majeure support",
      "Company Directory with Tribe Structure visualization & quick contact integrations",
      "Employee Profile Self-Service with data change request & HRGA approval workflow",
      "Role-Based Authentication & Security with role-specific routing & access control",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    role: "Solo Developer & Product Owner",
    liveUrl: "",
    // Screenshot gallery — diload langsung dari folder /public demi performa maksimal
    screenshots: [
      { url: "/images/projects/hris-analytics.png", caption: "HR Analytics Dashboard" },
      { url: "/images/projects/hris-pipeline.png", caption: "Recruitment Pipeline Board" },
      { url: "/images/projects/hris-executive.png", caption: "Executive Dashboard" },
    ],
  },
  {
    title: "Consulting Web Platform",
    subtitle: "Afterwork Consulting",
    year: "2026",
    status: "Live",
    logo: "/images/logos/afterwork_consulting_logo.jpg",
    description:
      "A comprehensive web application that digitizes the psychological evaluation process for Afterwork Consulting. Built for corporate talent assessment and individual counseling, it features landing page for public (B2B/B2C), automated test scoring, instant PDF report generation, client scheduling, and an integrated admin management hub.",
    highlights: [
      { label: "Psychometric Instruments", value: "6+" },
      { label: "Admin Modules", value: "7" },
      { label: "Psychologists Onboarded", value: "6" },
    ],
    features: [
      "Psychometric Assessment Engine: Automates intelligence tests, personality assessments, work style inventories, career interest profilers, and mental health screenings with real-time scoring and norm calculations",
      "Token-Based Test Distribution: Generates unique 6-character access tokens for individual and bulk assessment management with configurable expiration",
      "Admin Dashboard & Real-Time Analytics: Monitors candidate activity, visualizes profile charts (radar & line charts), and exports PDF psychograms",
      "Dual Public Portals: Specialized B2B corporate solutions and B2C individual counseling landing pages featuring free self-assessment tools",
      "Booking & Payment System: Seamless appointment scheduling, payment gateway integration, and discount voucher management",
      "Business & Operations Tools: Automated client invoicing, service pricing management, and role-based authentication via Supabase Auth",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Payment Gateway API",
      "Cal.com",
      "Recharts",
    ],
    role: "Solo Developer & Product Owner",
    liveUrl: "https://afterworkconsulting.com",
  },
  {
    title: "Children's Bookstore E-Commerce",
    subtitle: "Akinara Books & Library",
    year: "2025",
    status: "Live",
    logo: "/images/logos/akinara.png",
    description:
      "A full-stack e-commerce platform for a curated children's bookstore in Yogyakarta. The site features a public catalog with filtering and quick-view modals, a shopping cart with WhatsApp checkout, an AI-powered chatbot for book recommendations, and a complete admin panel for inventory management, order tracking, invoicing, and banner configuration.",
    highlights: [
      { label: "Book Catalog", value: "200+" },
      { label: "AI Chatbot", value: "RAG-based" },
      { label: "Admin Modules", value: "5" },
    ],
    features: [
      "Public Catalog with search, multi-filter (format, age, category), and quick-view book detail modals",
      "Shopping Cart with quantity management and one-click WhatsApp checkout integration",
      "AI Chatbot (Nala): RAG-powered book recommendation assistant with session memory and contextual responses",
      "Admin CMS: Full CRUD for book inventory, CSV bulk import/export, highlight management, and banner configuration",
      "Order Management: Customer database, order tracking with status flow (Diproses/Dikirim/Delivered), and invoice generation",
      "SEO Optimized: Dynamic sitemap, Open Graph metadata, Google Analytics, and canonical URL management",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "AI SDK",
    ],
    role: "Solo Developer",
    liveUrl: "https://akinarabooks.my.id",
  }
];

// --- EXPERIENCE DATA ---
export const experienceData = [
  {
    role: "Cofounder & Business Operations",
    company: "Afterwork Consulting",
    period: "Jun 2026 - Present",
    location: "Yogyakarta",
    logo: "/images/logos/afterwork_consulting_logo.jpg",
    desc: [
      "Practice as an active psychologist, facilitating 1-on-1 counseling and evidence-based mental health support for individuals and workplace professionals.",
      "Manage full-cycle daily operations across administrative, client management, and financial workflows, maintaining high service efficiency for all B2C and B2B engagements.",
      "Lead the digitalization of psychological assessments and HR tools, ensuring secure, valid, and accessible measurement for clients in compliance with data protection standards.",
      "Manage and scale the digital assessment platform, successfully supporting 25,000+ assessment sessions with zero downtime during viral traffic spikes.",
    ],
  },
  {
    role: "HR General Affair",
    company: "Tamtech International",
    period: "Jan 2023 - Present",
    location: "Yogyakarta (Onsite)",
    logo: "/images/logos/tamtech-international-logo.jpg",
    desc: [
      "Manage end-to-end recruitment lifecycle for 20+ roles annually, applying strategy to improve hiring quality and reduce early turnover.",
      "Administer daily HR & GA operations for 60+ employees, including HRIS, attendance reporting, and office asset management.",
      "Enforce company SOPs and provide employee counseling to address performance gaps and resolve internal issues.",
      "Developed and deployed an integrated HRIS utilizing AI development tools to eliminate administrative bottlenecks and centralize HR workflows.",
    ],
  },
  {
    role: "Freelance HR Affiliate",
    company: "KUPU ID",
    period: "Jan 2024 - Dec 2024",
    location: "Jakarta (Remote)",
    logo: "/images/logos/kupu-id-logo.jpg",
    desc: [
      "Managed full recruitment lifecycle ensuring client satisfaction.",
      "Handled job postings and offer negotiations.",
    ],
  },
  {
    role: "Sociology Teacher & School Counselor",
    company: "Husnul Khotimah Islamic Boarding School",
    period: "Apr 2022 - Dec 2022",
    location: "Kuningan (Onsite)",
    logo: "/images/logos/1630595087692.jpg",
    desc: [
      "Delivered counseling support through 50+ individual and group sessions, addressing academic stress, career guidance, and personal development.",
      "Taught Sociology curriculum to 13 classes (300+ students) weekly while leading the Sociology Study-Club extracurricular.",
      "Served as a dedicated Sociology tutor for the 12th-grade university entrance exam (SNBT) Preparation Program.",
    ],
  },
  {
    role: "HR Operations Excellence",
    company: "MyRobin.ID",
    period: "Aug 2021 - Dec 2021",
    location: "Jakarta (Remote)",
    logo: "/images/logos/myrobinid-logo.jpg",
    desc: [
      "Overseen end-to-end recruitment for clients in logistics & transport sectors.",
      "Built and delivered weekly data-driven reports to clients, providing actionable hiring insights that improved sourcing strategy.",
    ],
  },
  {
    role: "Field Recruiter",
    company: "Swakarya Insan Mandiri",
    period: "Jan 2021 - Apr 2021",
    location: "Yogyakarta (Onsite)",
    logo: "/images/logos/swamandiri-logo.jpg",
    desc: [
      "Successfully fulfilled a target of 200 call center agents within 3 months, achieving 100% fulfillment rate ahead of deadline.",
      "Built sourcing pipelines through partnerships with 10+ vocational schools and local Dinas Ketenagakerjaan.",
    ],
  },
];

// --- EDUCATION DATA ---
export const educationData = [
  {
    degree: "Professional Program in Psychology (General Psychologist)",
    school: "Universitas Gadjah Mada",
    year: "2024 - 2026",
  },
  {
    degree: "Bachelor of Psychology",
    school: "Universitas Gadjah Mada",
    year: "2016 - 2021",
    note: "Awardee of Program Beasiswa Santri Berprestasi (PBSB) Kementerian Agama RI 2016-2020",
  },
];

// --- TRAININGS & CERTIFICATIONS DATA ---
export const trainingsData = [
  {
    name: "Tester: AJT Cognitive Ability Test",
    issuer: "Universitas Gadjah Mada",
    year: "2025",
    url: "https://drive.google.com/file/d/1oZmpqpQ2oTlfuSfeVQmewzSdsIYAEtwx/view?usp=sharing",
  },
  {
    name: "Diploma in HR Management",
    issuer: "Oxford Home Study Centre",
    year: "2024",
    url: "https://drive.google.com/file/d/1PXO7l1CktvbDwSu6h8gMXEP8N7MkoszT/view?usp=sharing",
  },
  {
    name: "HR Analytics: Mastering HR Metrics",
    issuer: "Mekari University",
    year: "2024",
    url: "https://univ.mekari.com/certificates/elxepgqtxg",
  },
  {
    name: "Foundations of Project Management",
    issuer: "Google",
    year: "2023",
    url: "https://coursera.org/share/d992699b3eb4b7cb844054ac0e929471",
  },
  {
    name: "Preparing to Manage Human Resources",
    issuer: "University of Minnesota",
    year: "2023",
    url: "https://coursera.org/share/b3b3e822e0138ca13da07f158a94a977",
  },
  {
    name: "Recruiting, Hiring, & Onboarding Employees",
    issuer: "University of Minnesota",
    year: "2023",
    url: "https://coursera.org/share/ab599e642944b509f304075cee97c6f2",
  },
];