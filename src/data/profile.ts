export type Metric = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  detail: string;
};

export type SkillCluster = {
  id: string;
  name: string;
  blurb: string;
  color: string;
  skills: string[];
};

export type Role = {
  company: string;
  title: string;
  period: string;
  start: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
};

export type Project = {
  id: string;
  name: string;
  kicker: string;
  outcome: string;
  description: string;
  stack: string[];
  accent: string;
};

export type Certification = {
  name: string;
  issuer: string;
  blurb: string;
};

export type NavSection = {
  id: string;
  label: string;
};

export const profile = {
  name: "Divyashree S",
  firstName: "Divyashree",
  role: "AWS Cloud & GenAI Developer",
  location: "Hyderabad, India",

  // Updated to the live domain after the first deploy.
  siteUrl: "https://divyashree-portfolio.vercel.app",

  headline: "I build AI agents that survive production.",

  subheadline:
    "Autonomous agents and RAG pipelines on AWS Bedrock, standing on four years of Java and serverless backends that move millions of events a day.",

  positioning:
    "Open to senior engineering roles and founding-team collaborations where AI agents need to run in production, not just demo well.",

  summary:
    "Four-plus years across Generative AI, Java backend engineering, and AWS serverless architecture. I build autonomous AI agents and RAG pipelines on AWS Bedrock — combining LLM reasoning with secure tool orchestration over MCP — on top of a strong foundation in scalable, cloud-native systems for healthcare and payroll platforms.",

  metaDescription:
    "Divyashree S — AWS Cloud & GenAI Developer in Hyderabad. Building autonomous AI agents and RAG pipelines on AWS Bedrock, backed by four years of Java, Node.js and serverless engineering at scale.",

  keywords: [
    "Divyashree S",
    "GenAI Developer",
    "Agentic AI",
    "AWS Bedrock",
    "AgentCore",
    "RAG",
    "MCP",
    "AI Agents",
    "Java",
    "Spring Boot",
    "AWS Lambda",
    "Step Functions",
    "Hyderabad",
  ],

  links: {
    email: "divyashreenaidu20@gmail.com",
    linkedin: "https://www.linkedin.com/in/divyashree-s-81a72516b",
    github: null as string | null,
    resume: null as string | null,
  },

  // Web3Forms delivers submissions straight to the inbox above with no backend.
  // Set NEXT_PUBLIC_WEB3FORMS_KEY to switch the contact form from mailto to live send.
  contactFormKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? null,
};

export const navSections: NavSection[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const metrics: Metric[] = [
  {
    value: 4,
    suffix: "+",
    label: "Years in production",
    detail: "GenAI, Java backends and AWS serverless since 2022",
  },
  {
    value: 99.9,
    suffix: "%",
    decimals: 1,
    label: "Uptime sustained",
    detail: "On an adjudication engine handling millions of events a day",
  },
  {
    value: 30,
    prefix: "~",
    suffix: "%",
    label: "Latency removed",
    detail: "Claims processing, via async execution and Redis caching",
  },
  {
    value: 40,
    suffix: "%",
    label: "Fewer manual errors",
    detail: "Payroll microservices rebuilt on Spring Boot and JPA",
  },
];

export const skillClusters: SkillCluster[] = [
  {
    id: "genai",
    name: "GenAI & Agentic AI",
    blurb:
      "Agents that plan, call tools and explain themselves — with an audit trail.",
    color: "#38e8ff",
    skills: [
      "LLMs",
      "AI Agents",
      "RAG",
      "MCP",
      "AWS Bedrock",
      "AgentCore",
      "PydanticAI",
      "Prompt Engineering",
      "Vector Search",
    ],
  },
  {
    id: "aws",
    name: "AWS & Serverless",
    blurb:
      "Event-driven architecture that scales down to zero and up to millions.",
    color: "#8b5cf6",
    skills: [
      "Lambda",
      "Step Functions",
      "API Gateway",
      "DynamoDB",
      "S3",
      "CloudWatch",
      "IAM",
      "Secrets Manager",
      "Terraform",
    ],
  },
  {
    id: "backend",
    name: "Backend Engineering",
    blurb:
      "The unglamorous layer that decides whether any of the above stays up.",
    color: "#f472b6",
    skills: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Microservices",
      "Hibernate",
      "JPA",
      "Kafka",
      "Oracle DB",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    id: "frontend",
    name: "Frontend & Delivery",
    blurb: "Enough of the stack to ship a feature end to end, and to run a sprint.",
    color: "#fbbf24",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Agile / Scrum",
      "Sprint Planning",
      "Splunk",
      "Dynatrace",
    ],
  },
];

export const experience: Role[] = [
  {
    company: "The Cigna Group",
    title: "Software Engineering Analyst",
    period: "Apr 2025 — Present",
    start: "2025",
    location: "Hyderabad, India",
    summary:
      "Building agentic AI for production operations while keeping a high-throughput claims platform fast and available.",
    highlights: [
      "Built an enterprise-grade AI SRE Agent on AWS Bedrock AgentCore and PydanticAI, automating task planning and tool calling for production operations.",
      "Connected the agent to observability tooling over an MCP Gateway, turning raw Dynatrace telemetry into structured, auditable root-cause reports.",
      "Shipped a RAG chatbot on AWS Bedrock, powered by an S3 knowledge base and vector search.",
      "Engineered Node.js APIs and a high-throughput adjudication engine on Lambda and Step Functions — millions of events per day at 99.9% uptime.",
      "Cut claims processing latency by roughly 30% through async execution and Redis caching.",
      "Secured workflows with Secrets Manager and IAM; scaled the data layer with DynamoDB and S3.",
      "Automated infrastructure with Terraform and monitored it with CloudWatch and Splunk for faster, safer deployments.",
    ],
    stack: [
      "AWS Bedrock",
      "AgentCore",
      "PydanticAI",
      "MCP",
      "Node.js",
      "Lambda",
      "Step Functions",
      "DynamoDB",
      "Redis",
      "Terraform",
    ],
    current: true,
  },
  {
    company: "ADP",
    title: "Senior Member Technical",
    period: "Sep 2024 — Mar 2025",
    start: "2024",
    location: "Hyderabad, India",
    summary:
      "Led core payroll microservices and the correction workflows that keep compliance airtight.",
    highlights: [
      "Led development of core microservices in Java, Spring Boot, Hibernate and JPA, cutting manual processing errors by 40%.",
      "Optimized OracleDB queries handling complex payroll data for 500–750 employees per batch.",
      "Partnered on React modules for seamless backend-to-UI data flow.",
      "Drove correction workflow improvements for real-time validation and strict compliance.",
      "Led cross-functional sprint planning, consistently shipping features on schedule.",
    ],
    stack: ["Java", "Spring Boot", "Hibernate", "JPA", "Oracle DB", "React"],
  },
  {
    company: "ADP",
    title: "Member Technical",
    period: "Jul 2022 — Sep 2024",
    start: "2022",
    location: "Hyderabad, India",
    summary:
      "Full-stack delivery across payroll products, from feature work to production debugging.",
    highlights: [
      "Developed and maintained full-stack applications across front-end and back-end technologies.",
      "Implemented new features, enhancements and performance optimizations to improve user experience and application functionality.",
      "Collaborated with cross-functional teams to troubleshoot, debug and resolve technical issues, keeping software operations reliable.",
    ],
    stack: ["Java", "Spring Boot", "JavaScript", "React", "Oracle DB"],
  },
  {
    company: "Katalyst India",
    title: "Scholar",
    period: "Aug 2018 — Jun 2022",
    start: "2018",
    location: "Bangalore, India",
    summary:
      "Selected into a non-profit that mentors and trains young women from underprivileged backgrounds toward academic and professional success.",
    highlights: [
      "Four years of structured mentoring, leadership training and professional development alongside an engineering degree.",
    ],
    stack: ["Leadership", "Mentorship"],
  },
];

export const projects: Project[] = [
  {
    id: "sre-agent",
    name: "AI SRE Agent",
    kicker: "Agentic AI · The Cigna Group",
    outcome: "Raw telemetry in, auditable root-cause reports out.",
    description:
      "An enterprise AI Site Reliability agent on AWS Bedrock AgentCore and PydanticAI that plans its own tasks and calls production tooling. An MCP Gateway gives it safe, governed access to observability data from Dynatrace, so an on-call engineer gets a structured explanation instead of a wall of metrics.",
    stack: ["Bedrock AgentCore", "PydanticAI", "MCP Gateway", "Dynatrace", "Python"],
    accent: "#38e8ff",
  },
  {
    id: "rag-chatbot",
    name: "Bedrock RAG Chatbot",
    kicker: "Retrieval-Augmented Generation",
    outcome: "Grounded answers over an internal knowledge base.",
    description:
      "A retrieval-augmented chatbot on AWS Bedrock backed by an S3 knowledge base and vector search, so responses are anchored to real internal documents rather than model recall.",
    stack: ["AWS Bedrock", "S3", "Vector Search", "RAG"],
    accent: "#8b5cf6",
  },
  {
    id: "adjudication",
    name: "Claims Adjudication Engine",
    kicker: "High-throughput serverless",
    outcome: "Millions of events a day at 99.9% uptime.",
    description:
      "Node.js APIs and a serverless adjudication engine on Lambda and Step Functions, scaled with DynamoDB and S3 and secured with IAM and Secrets Manager. Async execution and Redis caching removed roughly 30% of processing latency.",
    stack: ["Node.js", "Lambda", "Step Functions", "DynamoDB", "Redis", "Terraform"],
    accent: "#f472b6",
  },
  {
    id: "payroll",
    name: "Payroll Microservices",
    kicker: "Java platform · ADP",
    outcome: "40% fewer manual processing errors.",
    description:
      "Core payroll microservices in Java, Spring Boot, Hibernate and JPA, with OracleDB queries tuned for batches of 500–750 employees and correction workflows rebuilt around real-time validation and compliance.",
    stack: ["Java", "Spring Boot", "Hibernate", "JPA", "Oracle DB", "React"],
    accent: "#fbbf24",
  },
];

export const certifications: Certification[] = [
  {
    name: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    blurb: "Generative AI, foundation models and responsible AI practice on AWS.",
  },
  {
    name: "AWS Certified Developer — Associate",
    issuer: "Amazon Web Services",
    blurb: "Building, deploying and debugging cloud-native applications on AWS.",
  },
];

export const education = {
  school: "Visvesvaraya Technological University",
  degree: "B.E., Electrical, Electronics and Communications Engineering",
  period: "2018 — 2022",
};
