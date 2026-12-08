// All site copy lives here. Wrap text in **double asterisks** to emphasize it
// in experience bullets.

export const profile = {
  name: "Muhammad Afzal",
  title: "Full-Stack & AI Engineer",
  summary:
    "Full-stack engineer in Lahore, Pakistan, building production web apps with React, Next.js and NestJS, and AI products with LLMs, voice AI and workflow automation. Experience across fintech, e-commerce, healthcare and SaaS.",
  email: "muhammad.afzal.110190@gmail.com",
  phone: "+92 345 7066680",
  phoneHref: "tel:+923457066680",
  linkedin: "https://www.linkedin.com/in/muhammad-afzal-754966261/",
  github: "https://github.com/muhammadafzal-io",
}

export const proofPoints = [
  { value: "5+ years", label: "building production web applications" },
  { value: "5+ platforms", label: "delivered at KalPay (LUMS)" },
  { value: "99.9%", label: "payment success rate on live transactions" },
  { value: "1,000+ users", label: "reached by automated daily notifications" },
]

export const about = [
  "I build web products end to end with TypeScript, React, Next.js, Node.js and NestJS: the interface, the REST or GraphQL API behind it, the PostgreSQL schema, and the deployment on AWS or Vercel.",
  "At KalPay (LUMS) I have delivered platforms across fintech, BNPL e-commerce, education, hiring and SaaS, including Stripe and PayFast payments, JWT authentication and role-based access control.",
  "My AI work includes a real-time voice agent on the OpenAI Realtime API, an SEO content automation SaaS, and a rules engine that understands plain English. I'm based in Lahore, open to remote work, and used to working with international clients.",
]

export const education = {
  degree: "Master of Computer Science (MCS)",
  school: "Virtual University of Pakistan, Lahore",
  period: "Aug 2017 – Aug 2019",
}

export type Project = {
  id: string
  title: string
  tagline: string
  context?: string
  description: string
  details?: string[]
  technologies: string[]
  link?: { href: string; label: string }
}

export const featuredProjects: Project[] = [
  {
    id: "vetrix",
    title: "Vetrix",
    tagline: "AI front desk and practice platform for veterinary clinics",
    context: "Own product",
    description:
      "An AI assistant answers pet owners by text chat and real-time voice, grounded in the clinic's knowledge base and live database.",
    details: [
      "LLM guardrails keep prices, times and doctors accurate: a deterministic engine owns booking and triage, and any LLM rewrite missing a required fact falls back to the scripted reply.",
      "Triage combines rule-based checks with LLM assessment, so urgency can only escalate.",
      "Clinic portal with analytics dashboard, clients, patients, reminders, retention flows, waitlist and settings, plus the public clinic website.",
    ],
    technologies: ["Next.js", "TypeScript", "OpenAI API", "Neon Postgres", "Voice AI", "Structured Outputs", "Prompt Caching", "Twilio", "GCP Cloud Run"],
    link: { href: "https://github.com/muhammadafzal-io/vetrix-workspace", label: "View on GitHub" },
  },
  {
    id: "the-brief",
    title: "The Brief",
    tagline: "AI SEO content automation SaaS",
    context: "KalPay",
    description:
      "A 7-stage pipeline from site scraping and keyword research to AI writing, AI quality review, DALL-E images and auto-publishing, in 8 languages.",
    details: [
      "Publishes to WordPress, Webflow, Ghost, Medium, Substack or Shopify.",
      "Multi-tenant onboarding captures business context, competitor URLs, tone preferences and GA4 data to personalize each article.",
    ],
    technologies: ["OpenAI API", "DALL-E", "n8n", "SerpAPI", "Semrush", "Ahrefs", "Supabase"],
    link: { href: "https://seo-onboarding.vercel.app/onboarding", label: "Open live site" },
  },
  {
    id: "flow",
    title: "Flow",
    tagline: "AI-assisted client retention SaaS for aesthetic clinics",
    context: "KalPay",
    description:
      "Booking, calendar, waitlist and CRM, plus an AI rules engine that turns plain-English rules into automated, treatment-triggered campaigns.",
    details: [
      "Audience targeting and rule-performance tracking.",
      "RBAC for platform administration, with activity and email logging for auditability.",
    ],
    technologies: ["OpenAI API", "Next.js", "NestJS", "RBAC", "CRM"],
  },
  {
    id: "voice-agent",
    title: "AI Voice Booking Agent",
    tagline: "Real-time voice assistant for a US med spa",
    context: "Freelance",
    description:
      "A speech-to-speech agent that handles appointment booking conversations and completes the booking through backend tool calls.",
    details: [
      "Prompts written as typed TypeScript functions, with live booking state injected each turn.",
      "Sessions hardened against reconnection race conditions and data-channel drops.",
    ],
    technologies: ["OpenAI Realtime API", "WebRTC", "React", "TypeScript", "Tool Calling"],
  },
]

export const moreProjects: Project[] = [
  {
    id: "rasayi",
    title: "Rasayi Workspace",
    tagline: "BNPL e-commerce platform",
    context: "KalPay",
    description:
      "Live Shariah-compliant BNPL e-commerce platform selling electronics, e-bikes and travel packages on interest-free installments. Order, inventory and procurement workflows with two-way Google Sheets sync.",
    technologies: ["React", "NestJS", "TypeScript", "GraphQL", "Apollo Client", "PostgreSQL", "MySQL", "Google Sheets API"],
    link: { href: "https://rasayi.portal.kalpayfinancials.com/", label: "Visit" },
  },
  {
    id: "mayfair",
    title: "Mayfair Platform",
    tagline: "Order and customer management",
    context: "KalPay",
    description:
      "Order and customer management with OTP verification and Stripe/PayFast payments; API validation cut manual order errors by 50%.",
    technologies: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Stripe", "PayFast", "SendGrid"],
    link: { href: "https://staging.mayfairhighstreet.com/auth", label: "Visit" },
  },
  {
    id: "hiring",
    title: "Hiring Management System",
    tagline: "Full-stack hiring platform",
    description:
      "Built from ERD to production with JWT auth, RBAC for 3 roles (Admin, Recruiter and Customer), subscriptions and real-time chat; 500+ job submissions per month.",
    technologies: ["Next.js", "NestJS", "TypeScript", "GraphQL", "Apollo Client", "PostgreSQL", "Socket.IO", "JWT"],
    link: { href: "https://github.com/muhammadafzal-io/job-seeker/", label: "GitHub" },
  },
  {
    id: "taleem",
    title: "Taleem Workspace",
    tagline: "Student loan automation",
    context: "KalPay",
    description:
      "Student loan automation with two-way Excel-PostgreSQL sync, cutting manual data entry by 60%. Customer, order and transaction modules with backend validation.",
    technologies: ["NestJS", "React", "TypeScript", "PostgreSQL", "Excel integration"],
    link: { href: "https://taleem.portal.kalpayfinancials.com/sign-in", label: "Visit" },
  },
  {
    id: "kaltech",
    title: "KalTech Website",
    tagline: "Company website",
    context: "Freelance",
    description:
      "Fully responsive, animated landing page with dynamic content and smooth scroll-based animations.",
    technologies: ["Next.js", "TypeScript", "Material-UI"],
    link: { href: "https://kaltech.online/", label: "Visit" },
  },
  {
    id: "ecommerce",
    title: "Ecommerce Platform",
    tagline: "WooCommerce store with installments",
    description:
      "Custom cart and checkout workflows over REST APIs, dynamic installment plan calculations, and automated payment reminder emails for due and maturity dates.",
    technologies: ["WooCommerce", "WordPress", "REST API", "JavaScript", "PHP", "MySQL"],
    link: { href: "http://rasayi.kalpayfinancials.com/", label: "Visit" },
  },
]

export const experience = [
  {
    title: "Software Engineer, Full-Stack",
    company: "KalPay (LUMS)",
    location: "Lahore, Pakistan",
    period: "Mar 2022 – Present",
    highlights: [
      "Delivered **5+ production platforms** with React, Next.js and NestJS across fintech, BNPL e-commerce and education, cutting page load times by **40%** through optimized rendering and API-level caching.",
      "Architected modular NestJS backend services with GraphQL and REST APIs, improving backend API performance by **45%** through database indexing in PostgreSQL and MongoDB.",
      "Integrated Stripe and PayFast payment gateways across 3 fintech portals, sustaining a **99.9% payment success rate** on live transactions.",
      "Implemented JWT authentication, role-based access control (RBAC) and real-time messaging with Socket.IO across multiple platforms.",
      "Automated student loan and BNPL operations workflows, cutting manual data entry by **60%** and request-processing time by **30%**.",
      "Developed automated notification services with SendGrid and Nodemailer, delivering daily summaries and alerts to **1,000+ active users**.",
      "Built two AI-integrated SaaS products, **The Brief** (AI SEO content automation) and **Flow** (AI-assisted client retention), using the OpenAI API, DALL-E and n8n.",
      "Deployed applications on AWS and Vercel and worked directly with business stakeholders and international clients.",
      "Built and maintained company and product websites using Next.js, React.js and WordPress.",
    ],
  },
  {
    title: "Freelance AI and Full-Stack Engineer",
    company: "Independent",
    location: "Remote",
    period: "2026 – Present",
    highlights: [
      "Built an **AI voice booking agent** for a US med spa client (Austin, TX) using React, TypeScript and the OpenAI Realtime API over WebRTC, with a server-side tool-calling pipeline for booking actions.",
      "Designed agent prompts as typed TypeScript functions with live booking state injected each turn, with separate voice and chat behavior.",
      "Improved agent reliability by fixing tool-round limits, stale state and invalid timestamp handling, and hardened real-time sessions against reconnection race conditions and data-channel drops.",
      "Benchmarked voice AI platforms (Vapi, Retell AI, Bland.ai, ElevenLabs, OpenAI Realtime API) on all-in cost versus advertised pricing.",
      "Built and launched responsive, SEO-friendly business websites and web applications for clients using Next.js, React.js and WordPress, independently and through Secure Link IT Solution, including kaltech.online.",
    ],
  },
  {
    title: "Associate Backend Engineer",
    company: "Vie Apps Studio",
    location: "Lahore, Pakistan",
    period: "Oct 2021 – Feb 2022",
    highlights: [
      "Built backend systems with Node.js, Express.js, MongoDB and MySQL, improving API response efficiency by **25%**.",
      "Extended WordPress and WooCommerce sites with custom plugin development for multiple clients.",
      "Built REST API integrations and backend data workflows for client SaaS projects using Git-based version control.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "PowerHouse",
    location: "Remote",
    period: "Jun 2021 – Oct 2021",
    highlights: [
      "Developed backend workflows with Node.js, NestJS and Supabase.",
      "Designed and implemented authentication and scheduling services, and defined the API contracts the frontend team built against.",
    ],
  },
]

export const skillGroups = [
  { name: "AI and LLM", skills: ["OpenAI API", "GPT-4o", "OpenAI Realtime API", "DALL-E", "LLM Integration", "AI Agents", "Function Calling", "Tool Calling", "Prompt Engineering", "Voice AI", "WebRTC"] },
  { name: "Automation", skills: ["n8n", "Workflow Automation", "SerpAPI", "Google Sheets API", "GA4"] },
  { name: "Frontend", skills: ["React", "Next.js", "Tailwind CSS", "Material-UI", "Apollo Client", "HTML", "CSS"] },
  { name: "Backend", skills: ["Node.js", "NestJS", "Express.js", "REST API", "GraphQL", "WebSockets", "Socket.IO"] },
  { name: "Languages", skills: ["TypeScript", "JavaScript", "PHP", "C++"] },
  { name: "Databases", skills: ["PostgreSQL", "Neon", "MySQL", "MongoDB", "Supabase"] },
  { name: "Cloud and DevOps", skills: ["AWS (EC2, S3, Lambda)", "Docker", "CI/CD", "Vercel", "Git"] },
  { name: "Payments and integrations", skills: ["Stripe", "PayFast", "SendGrid", "Nodemailer"] },
  { name: "Authentication and security", skills: ["JWT", "RBAC", "OTP Verification"] },
  { name: "CMS and e-commerce", skills: ["WordPress", "WooCommerce", "Shopify", "Custom Plugin Development"] },
  { name: "Tools", skills: ["Postman", "Swagger", "Jira", "Asana"] },
]
