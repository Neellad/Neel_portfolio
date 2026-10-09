export const profile = {
  name: "Neel Lad",
  title: "Software Development Engineer (SDE) | Full-Stack & Mobile",
  location: "Ahmedabad, Gujarat, India",
  phone: "+91 9023429387",
  email: "neeludaylad1309@gmail.com",
  linkedin: "https://www.linkedin.com/in/neel-lad-b8ba3a1b9/",
  linkedinHandle: "neel-lad",
  github: "https://github.com/Neellad",
  githubHandle: "Neellad",
  resumeUrl: "/Neel-Lad-Resume.pdf",
  summary:
    "Software Development Engineer (SDE) with 2.5+ years of experience building production software across mobile, full-stack web, and conversational AI for EdTech, FinTech, e-commerce, and Enterprise ERP. Shipped 10+ production apps (Flutter and Next.js/MongoDB) at a 99.9% crash-free rate, authored 3 reusable SDK packages used across 5+ apps, and built AI chatbots with LLM streaming, Amazon Lex, and IBM Watson.",
  highlights: [
    { label: "Years of Experience", value: "2.5+" },
    { label: "Production Apps Shipped", value: "10+" },
    { label: "Crash-Free Rate", value: "99.9%" },
    { label: "SDK Packages Published", value: "3" },
  ],
} as const;

export type SkillCategory = {
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Dart", "JavaScript", "TypeScript"],
  },
  {
    title: "Mobile",
    skills: ["Flutter", "Android", "iOS", "Clean Architecture", "BLoC", "GetX", "Provider", "MVVM"],
  },
  {
    title: "Backend & Web",
    skills: [
      "Next.js",
      "Node.js",
      "REST APIs",
      "SSE",
      "Socket.IO",
      "MongoDB",
      "Supabase",
      "Firebase (Auth, Firestore, Storage, Crashlytics, FCM)",
    ],
  },
  {
    title: "AI & Chatbots",
    skills: ["OpenAI APIs (GPT-4o Mini)", "Amazon Lex", "IBM Watson", "Speech-to-Text"],
  },
  {
    title: "Tools & Practices",
    skills: [
      "Git/GitHub",
      "Jira",
      "Agile/Scrum",
      "RBAC/ACL",
      "Multi-flavor Builds",
      "App Store & Play Store Releases",
    ],
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "MarksEasy Preparation Pvt. Ltd. (Prepseed)",
    role: "Software Development Engineer (SDE)",
    period: "July 2025 – Present",
    points: [
      "Shipped 10+ production applications across Flutter (iOS/Android) and Next.js/MongoDB for EdTech franchise admin, NGO field operations, and real-estate lead management, maintaining a 99.9% crash-free rate.",
      "Designed and published 3 reusable Flutter SDK packages (AI chatbot with SSE streaming & speech-to-text, real-time chat, leads/CRM) used across 5+ production apps, cutting duplicate development.",
      "Built a field-operations CRM with role-based access control (RBAC/ACL), home-visit tracking, and live location tracking.",
      "Integrated secure payments (Razorpay) and REST APIs for features serving 1,000+ active users; configured dev/prod flavor builds and owned full-cycle App Store/Play Store deployments.",
    ],
  },
  {
    company: "Streebo",
    role: "Associate Technical Consultant (Conversational AI)",
    period: "June 2024 – July 2025",
    points: [
      "Implemented conversational AI solutions using GPT-4o Mini web data pipelines, training Amazon Lex and IBM Watson models to improve intent-matching accuracy by 35%.",
      "Led core modules for a live AI-driven e-commerce platform, integrating end-to-end checkout funnels, custom carousels, and Facebook Messenger webhooks to increase sales conversions by 15%.",
    ],
  },
  {
    company: "FinchWeb Technologies",
    role: "Full Stack Developer (Intern)",
    period: "Jan. 2024 – June 2024",
    points: [
      "Developed a role-based Full-Stack Web ERP to digitize the textile manufacturing lifecycle from raw materials to finished goods inventory management.",
      "Formulated automated accounting algorithms to compute complex production yield and worker payroll matrices, reducing manual tracking hours by 40%.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Childcare & EdTech Franchise Platform",
    description:
      "Flutter school/childcare app (1500+ downloads) with attendance, homework, and Flame-engine learning games for kids, paired with a Next.js franchise admin panel for centre heads and franchise owners — inquiry-form intake and a media pipeline handling HEIC/video conversion for classroom content.",
    tags: ["Flutter", "Next.js", "MongoDB", "Flame Engine"],
  },
  {
    title: "NGO Field-Operations ERP",
    description:
      "Field-operations ERP for an animal-rescue NGO — rescuer dispatch, mobile-van tracking, OPD/indoor/first-aid/pathology case entry, and real-time Socket.IO broadcast notifications; paired with a companion Flutter mobile app for rescuers.",
    tags: ["Next.js", "Flutter", "Socket.IO", "Firebase", "NGO"],
  },
  {
    title: "Real-Estate Lead CRM",
    description:
      "Real-estate lead-management CRM across mobile and web — lead sources, broker management, campaigns, site visits, universal search, and an assignment-rule engine with real-time updates.",
    tags: ["Flutter", "Next.js", "Socket.IO", "CRM"],
  },
  {
    title: "FinTech Digital Lending App",
    description:
      "B2C digital lending app — instant KYC (Digio), e-signature, bullet loans with automated EMI schedules, and Razorpay payments, with geolocation-based onboarding for regulated fintech compliance.",
    tags: ["Flutter", "FinTech", "KYC", "Razorpay"],
  },
  {
    title: "E-Commerce Shopping App",
    description:
      "Full e-commerce app — product catalog, cart, wishlist, coupons, wallet, and order tracking with Razorpay checkout and customer reviews.",
    tags: ["Flutter", "E-Commerce", "Razorpay", "GetX"],
  },
  {
    title: "Community Field-Visit CRM",
    description:
      "Flutter field-operations CRM with role-based ACL, home-visit tracking, and onboarding flows, shipped with a dev/prod flavor pipeline for controlled releases.",
    tags: ["Flutter", "GetX", "ACL", "CRM"],
  },
  {
    title: "AI Chatbot & SDK Ecosystem",
    description:
      "Built drop-in Flutter SDKs for streaming AI chat, speech-to-text, and leads/CRM tracking, published and reused across 5+ production apps, plus an embeddable admission CRM with dynamic inquiry pipelines.",
    tags: ["Flutter", "SSE Streaming", "Speech-to-Text", "SDK Architecture"],
  },
  {
    title: "SchoolGrid (Personal Project)",
    description:
      "Modeled school timetable generation as a constraint-satisfaction problem solved with Google OR-Tools CP-SAT, guaranteeing zero teacher/room/section conflicts school-wide. FastAPI + Supabase backend, Flutter/GetX client, deployed live on Render.",
    tags: ["FastAPI", "OR-Tools", "Flutter", "Supabase", "CP-SAT"],
  },
];

export const education = {
  school: "GH Patel College of Engineering & Technology",
  degree: "Bachelor of Engineering in Computer Engineering (CGPA: 8/10)",
  period: "July 2020 – May 2024",
};

export const navLinks = [
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Live Demo", href: "#demo" },
];
