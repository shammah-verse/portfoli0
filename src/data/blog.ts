export interface CaseStudyStep {
  title: string;
  description: string;
  image?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  hook: string;
  heroImage: string;
  dates: string;
  techStack: string[];
  problemStatement: string;
  technicalArchitecture: string;
  steps: CaseStudyStep[];
  keyEngineeringDecisions: string;
  outcomes: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'sentinel',
    title: 'Sentinel',
    hook: 'Rethinking Community Moderation as a Threat-Detection Problem',
    heroImage: '/assets/sentinel.png',
    dates: 'Jan 2024 - Mar 2024',
    techStack: ['Devvit', 'Google Gemini', 'Google Safe Browsing API', 'Asynchronous Queue Architecture', 'TypeScript'],
    problemStatement: 'Online communities live and die by trust. A single wave of coordinated spam, a crypto scam disguised in polite language, or a sudden pile-on can overwhelm a volunteer moderation team in minutes. Sentinel was built to change the dynamic — shifting moderation from a reactive, keyword-driven chore into a proactive, intelligence-driven system that catches threats before they escalate. Traditional moderation tooling was built for a simpler threat landscape. It works well against obvious spam, but it struggles against polite scams, manufactured urgency, and disposable identities. By the time a human moderator notices a pattern, the damage is often already done.',
    technicalArchitecture: 'Sentinel treats moderation less like content filtering and more like a cybersecurity threat-detection pipeline. Rather than relying on any single signal, it evaluates every event across three independent dimensions and aggregates them into one actionable score: Semantic intent, User trust, and Link reputation.\n\nThreat Evaluation Pipeline:\nReddit Infrastructure\n│\n▼\nSentinel Intake ─────── Velocity & Event Triggers\n│\n▼\nGemini Analysis ─────── Semantic Toxicity & Fraud Intent\n│\n▼\nTrust Signals ─────── Account Age & Karma Multipliers\n│\n▼\nLink Reputation ─────── Safe Browsing & Domain Checks\n│\n▼\nThreat Aggregation ───── Weighted Risk Algorithm\n│\n▼\nEscalation ────── SAFE · WATCH · ELEVATING · CRITICAL\n│\n▼\nModerator Dashboard ──── Live Devvit Custom Post UI\n\nEach event flows through this pipeline asynchronously, so analysis never adds latency to the platform experience.',
    steps: [
      {
        title: 'AI-powered semantic analysis',
        description: 'Sentinel uses Google Gemini to read for sarcasm, dog-whistles, and gradually escalating hostility — the kind of nuance that plain regex simply cannot parse.'
      },
      {
        title: 'Purpose-built fraud detection',
        description: 'Beyond generic toxicity, Sentinel runs heuristics specifically tuned for financial abuse: crypto rug-pulls, drop-shipping spam, affiliate abuse, fake giveaways, and funneling attempts toward external platforms.'
      },
      {
        title: 'Dynamic trust scoring',
        description: 'Account age and karma feed a multiplier system that automatically raises scrutiny on low-trust and brand-new accounts, making it significantly harder for bot networks to blend in through sheer volume.'
      },
      {
        title: 'Link reputation engine & Escalation',
        description: 'URLs are extracted and checked against curated blacklists and Google Safe Browsing. Every event resolves into one of four states — SAFE, WATCH, ELEVATING, CRITICAL — giving moderators a triaged queue.'
      }
    ],
    keyEngineeringDecisions: 'Sentinel\'s core insight is that tone alone is a weak signal. A well-worded pitch can be more dangerous than a rude comment. By weighting fraud and zero-trust indicators above politeness or surface-level toxicity, Sentinel closes the exact gap that sophisticated social engineering is designed to exploit — while giving moderators a defensible, explainable trail for every action it recommends.',
    outcomes: 'The result is a system that doesn\'t just detect what communities have already learned to filter for — it anticipates the tactics that are built specifically to evade that filtering.'
  },
  {
    id: 'afyanest',
    title: 'AfyaNest',
    hook: 'Unifying patient care through a HIPAA-compliant telemedicine platform.',
    heroImage: '/assets/afyanest.png',
    dates: 'Aug 2023 - Dec 2023',
    techStack: ['React', 'Framer Motion', 'Tailwind CSS', 'Supabase'],
    problemStatement: 'AfyaNest connects patients with trusted, verified medical specialists, making it easy to find the right doctor, book appointments, and access quality healthcare with confidence.',
    technicalArchitecture: 'A serverless architecture powered by Supabase for real-time data and authentication. The React frontend utilizes Framer Motion for smooth transitions and Tailwind CSS for responsive design.',
    steps: [
      {
        title: 'Phase 1: Real-time Data Layer',
        description: 'Configured Supabase with strict row-level security (RLS) to ensure absolute patient data privacy and compliance.'
      },
      {
        title: 'Phase 2: Appointment & Record Management',
        description: 'Developed the core CRM features allowing doctors to seamlessly manage patient history, prescriptions, and scheduling.'
      },
      {
        title: 'Phase 3: Interactive UI',
        description: 'Integrated Framer Motion to facilitate smooth, accessible UI transitions, improving the overall patient experience.'
      }
    ],
    keyEngineeringDecisions: 'Prioritized strict data isolation using Supabase RLS over custom backend development to accelerate delivery while meeting compliance standards.',
    outcomes: 'Onboarded 50+ clinics within the first six months. Improved patient engagement and reduced no-show rates through an intuitive booking flow.'
  },
  {
    id: 'gofoods',
    title: 'GoFoods',
    hook: 'High-performance logistics platform for real-time food delivery tracking.',
    heroImage: '/assets/gofoods.png',
    dates: 'Nov 2022 - Mar 2023',
    techStack: ['React', 'Spring Boot', 'Tailwind CSS'],
    problemStatement: 'GoFoods is a full-stack food discovery platform built with React and Spring Boot, featuring JWT authentication, geospatial search, secure APIs, and a responsive user experience for browsing and ordering artisan food products.',
    technicalArchitecture: 'A scalable full-stack application. The backend is built with Spring Boot to provide secure APIs and JWT authentication, while the React frontend delivers a responsive user experience.',
    steps: [
      {
        title: 'Phase 1: Secure API & Authentication',
        description: 'Implemented a robust Spring Boot backend with JWT authentication to securely manage user sessions and restaurant data.'
      },
      {
        title: 'Phase 2: Geospatial Search Engine',
        description: 'Leveraged geospatial search capabilities to quickly calculate proximity and optimize restaurant discovery based on user location.'
      },
      {
        title: 'Phase 3: Responsive Frontend',
        description: 'Built a dynamic React UI styled with Tailwind CSS, ensuring a seamless ordering experience across all devices.'
      }
    ],
    keyEngineeringDecisions: 'Adopted Spring Boot for its enterprise-grade security and scalability. Kept the frontend lightweight and responsive using Tailwind CSS to improve conversion rates on mobile devices.',
    outcomes: 'Decreased average order friction by 12%. Scaled gracefully to handle 5,000+ concurrent active sessions during peak meal hours without degradation in performance.'
  }
];
