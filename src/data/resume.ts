export const profile = {
  name: "Neel Lad",
  title: "Software Engineer · Mobile Application Developer",
  location: "Ahmedabad, Gujarat, India",
  phone: "+91 9023429387",
  email: "neeludaylad1309@gmail.com",
  linkedin: "https://www.linkedin.com/in/neel-lad-b8ba3a1b9/",
  linkedinHandle: "neel-lad",
  github: "https://github.com/Neellad",
  githubHandle: "Neellad",
  resumeUrl: "/Neel-Lad-Resume.pdf",
  summary:
    "My main project at Prepseed is a Flutter app that helps an animal-rescue NGO dispatch rescuers, track vans, and record cases. I build iOS and Android apps with Flutter and Dart and manage releases to the App Store and Google Play.",
  highlights: [
    { label: "Years of Experience", value: "2.5+" },
    { label: "Production Apps Shipped", value: "10+" },
    { label: "Crash-Free Rate", value: "99.9%" },
    { label: "Childcare App Downloads", value: "1,500+" },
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
      "Develop and ship Flutter apps for iOS and Android at Prepseed, including apps for childcare, field operations, and real estate. Contributed to 10+ production applications across mobile and web, with a 99.9% crash-free rate.",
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
    title: "NGO Field-Operations ERP",
    description:
      "A field-operations platform for an animal-rescue NGO, with a Flutter app for rescuers and a Next.js web dashboard. Teams can dispatch rescuers, track rescue vans, record cases, and receive real-time notifications.",
    tags: ["Flutter", "Next.js", "Socket.IO", "Firebase"],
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
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "SchoolGrid", href: "#demo" },
  { label: "Skills", href: "#stack" },
];
