%-------------------------
% Resume in Latex
% Author : Harshibar (Adapted for Neel Lad)
% License : MIT
%------------------------

\documentclass[letterpaper,11pt]{article}

\usepackage{latexsym}
\usepackage[empty]{fullpage}
\usepackage{titlesec}
\usepackage{marvosym}
\usepackage[usenames,dvipsnames]{color}
\usepackage{verbatim}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}
\usepackage{fancyhdr}
\usepackage[english]{babel}
\usepackage{tabularx}

% --- ATS PARSING FIX ---
% Note: If you uncomment these two lines for better ATS parsing, 
% you MUST set your Overleaf compiler to "pdfLaTeX" in the Menu.
% \input{glyphtounicode}
% \pdfgentounicode=1

% fontawesome
\usepackage{fontawesome5}

% fixed width
\usepackage[scale=0.90,lf]{FiraMono}

% light-grey
\definecolor{light-grey}{gray}{0.83}
\definecolor{dark-grey}{gray}{0.3}
\definecolor{text-grey}{gray}{.08}

\DeclareRobustCommand{\ebseries}{\fontseries{eb}\selectfont}
\DeclareTextFontCommand{\texteb}{\ebseries}

% custom underilne
\usepackage{contour}
\usepackage[normalem]{ulem}
\renewcommand{\ULdepth}{1.8pt}
\contourlength{0.8pt}
\newcommand{\myuline}[1]{%
  \uline{\phantom{#1}}%
  \llap{\contour{white}{#1}}%
}

% custom font: helvetica-style
\usepackage{tgheros}
\renewcommand*\familydefault{\sfdefault} 
\usepackage[T1]{fontenc}

\pagestyle{fancy}
\fancyhf{} 
\fancyfoot{}
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}

% Adjust margins for strict 1-page compaction
\addtolength{\oddsidemargin}{-0.65in}
\addtolength{\evensidemargin}{-0.65in}
\addtolength{\textwidth}{1.3in}
\addtolength{\topmargin}{-0.85in}
\addtolength{\textheight}{1.7in}

\urlstyle{same}

\raggedbottom
\raggedright
\setlength{\tabcolsep}{0in}

% sans serif sections
\titleformat {\section}{
    \bfseries \vspace{-4pt} \raggedright \large 
}{}{0em}{}[\color{light-grey} {\titlerule[2pt]} \vspace{-6pt}]

%-------------------------
% Custom commands
\newcommand{\resumeItem}[1]{
  \item\small{
    {#1 \vspace{-4pt}}
  }
}

\newcommand{\resumeSubheading}[4]{
  \vspace{-4pt}\item
    \begin{tabular*}{\textwidth}[t]{l@{\extracolsep{\fill}}r}
      \textbf{#1} & {\color{dark-grey}\small #2}\vspace{0pt}\\ 
      \textit{#3} & {\color{dark-grey} \small #4}\\ 
    \end{tabular*}\vspace{-8pt}
}

\newcommand{\resumeProjectHeading}[2]{
    \vspace{-4pt}\item
    \begin{tabular*}{\textwidth}{l@{\extracolsep{\fill}}r}
      #1 & {\color{dark-grey} #2} \\
    \end{tabular*}\vspace{-8pt}
}

\newcommand{\resumeSubItem}[1]{\resumeItem{#1}\vspace{-6pt}}

\renewcommand\labelitemii{$\vcenter{\hbox{\tiny$\bullet$}}$}

\newcommand{\resumeSubHeadingListStart}{\begin{itemize}[leftmargin=0in, label={}]}
\newcommand{\resumeSubHeadingListEnd}{\end{itemize}\vspace{-6pt}}
\newcommand{\resumeItemListStart}{\begin{itemize}}
\newcommand{\resumeItemListEnd}{\end{itemize}\vspace{-6pt}}

\color{text-grey}

%-------------------------------------------
%%%%%%  RESUME STARTS HERE  %%%%%%%%%%%%%%%%%%%%%%%%%%%%

\begin{document}

%----------HEADING----------
\begin{center}
    \textbf{\Huge Neel Lad} \\ \vspace{2pt}
    \small \faPhone* \texttt{+91 9023429387} \hspace{1pt} $|$
    \hspace{1pt} \faEnvelope \hspace{2pt} \texttt{neeludaylad1309@gmail.com} \hspace{1pt} $|$ 
    \hspace{1pt} \href{https://www.linkedin.com/in/neel-lad-b8ba3a1b9/}{\faLinkedin \hspace{2pt} neel-lad} \hspace{1pt} $|$
    \hspace{1pt} \href{https://github.com/Neellad}{\faGithub \hspace{2pt} Neellad} \hspace{1pt} $|$
    \hspace{1pt} \href{https://neel-portfolio-kohl.vercel.app/}{\faGlobe \hspace{2pt} Portfolio} \hspace{1pt} $|$
    \hspace{1pt} \faMapMarker* \hspace{2pt}\texttt{Gujarat, India}
    \\ \vspace{-8pt}
\end{center}

%-----------PROFESSIONAL SUMMARY-----------
\section{PROFESSIONAL SUMMARY}
\vspace{1pt}
Flutter Developer (1+ year in the role; 2.5+ years total software experience) delivering production mobile apps and full-stack Next.js/MongoDB admin systems across FinTech, EdTech, and Enterprise ERP. Shipped 10+ Flutter apps at a 99.9\% crash-free rate and authored 3 reusable SDK packages reused across 5+ production apps. Core expertise in Dart, Flutter, Clean Architecture, and GetX/BLoC.
\vspace{-4pt}

%-----------TECHNICAL SKILLS-----------
\section{TECHNICAL SKILLS}
 \begin{itemize}[leftmargin=0in, label={}]
    \small{\item{
     \textbf{Languages \& Frameworks} {: Flutter, Dart (core); Next.js, JavaScript/TypeScript (applied)}\\
     \textbf{Architecture \& State Management} {: Clean Architecture, BLoC, GetX, MVVM, Provider}\\
     \textbf{Backend, Cloud \& AI} {: Firebase (Auth, Firestore, Storage, Crashlytics, FCM), MongoDB, Supabase, Socket.IO, IBM Watson, Amazon Lex, OpenAI APIs}\\
     \textbf{Tools \& Methodologies} {: Agile/Scrum, Git/GitHub, Jira, CI/CD (App Store \& Play Store), Role-Based ACL}
    }}
 \end{itemize}
 \vspace{-12pt}

%-----------EXPERIENCE-----------
\section{EXPERIENCE}
  \resumeSubHeadingListStart
    \resumeSubheading
      {Prepseed}{July 2025 -- Present}
      {Flutter Developer}{}
      \resumeItemListStart
        \resumeItem{Shipped 10+ production apps spanning Flutter and Next.js/MongoDB across childcare/EdTech franchise admin, NGO field-operations, and real-estate lead-management domains, at a 99.9\% crash-free rate.}
        \resumeItem{Authored and published 3 reusable Flutter SDK packages (AI chatbot with SSE streaming \& speech-to-text, real-time chat, leads/CRM) consumed across 5+ production apps, cutting redundant development.}
         \resumeItem{Built a Flutter field-operations CRM with role-based ACL, home-visit tracking, and dev/prod flavor release pipelines.}
        \resumeItem{Programmed high-availability features serving 1,000+ active users, including secure payment gateways (Razorpay), RBAC/ACL, and live location tracking; directed full-cycle Play Store/App Store deployments.}
      \resumeItemListEnd

    \resumeSubheading
      {Streebo}{June 2024 -- July 2025}
      {Associate Technical Consultant}{}
      \resumeItemListStart
        \resumeItem{Implemented conversational AI solutions using GPT-4o Mini web data pipelines, training Amazon Lex and IBM Watson models to improve intent-matching accuracy by 35\%.}
        \resumeItem{Led core modules for a live AI-driven e-commerce platform, integrating end-to-end checkout funnels, custom carousels, and Facebook Messenger webhooks to increase sales conversions by 15\%.}
      \resumeItemListEnd

    \resumeSubheading
      {FinchWeb Technologies}{Jan. 2024 -- June 2024}
      {Full Stack Developer (Intern)}{}
      \resumeItemListStart
        \resumeItem{Developed a role-based Full-Stack Web ERP to digitize the textile manufacturing lifecycle from raw materials to finished goods inventory management.}
        \resumeItem{Formulated automated accounting algorithms to compute complex production yield and worker payroll matrices, reducing manual tracking hours by 40\%.}
      \resumeItemListEnd
  \resumeSubHeadingListEnd

%-----------PROJECTS-----------
\section{KEY PROJECTS}
    \resumeSubHeadingListStart
      \resumeProjectHeading
          {\textbf{AI Chatbot \& SDK Ecosystem} $|$ \emph{Flutter, Dio, SSE, Speech-to-Text}}{}
          \resumeItemListStart
            \resumeItem{Built drop-in Flutter SDKs for streaming AI chat, speech-to-text, and leads/CRM tracking, published and reused across 5+ production apps.}
          \resumeItemListEnd

      \resumeProjectHeading
         {\textbf{SchoolGrid} (Personal) $|$ \emph{FastAPI, OR-Tools, Flutter, Supabase}}{}
          \resumeItemListStart
            \resumeItem{Modeled school timetable generation as a CP-SAT constraint-satisfaction problem via Google OR-Tools, guaranteeing zero teacher/room conflicts school-wide; Flutter/GetX client, deployed live on Render.}
          \resumeItemListEnd
    \resumeSubHeadingListEnd

%-----------EDUCATION-----------
\section {EDUCATION}
  \resumeSubHeadingListStart
    \resumeSubheading
      {GH Patel College of Engineering \& Technology}{July 2020 -- May 2024}
      {Bachelor of Engineering in Computer Engineering (CGPA: 8/10)}{}
  \resumeSubHeadingListEnd

%-------------------------------------------
\end{document}