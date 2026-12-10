export const projectTranslations = {
  'deco-my-tree': {
    context: 'Unboxers · Built and launched within one month, followed by freelance maintenance',
    title: 'The backend behind a service with over 6 million users.',
    description: 'I built and operated the API and AWS infrastructure for an anonymous messaging service. I managed database write load during traffic spikes and mitigated DDoS attacks.',
    role: 'Backend development · Infrastructure setup and operations',
    highlights: [
      'Built and launched within one month, with ownership of the backend and infrastructure',
      'Distributed database write load from the public API',
      'Mitigated DDoS attacks with FakeToken and AWS WAF',
      'Operated and maintained RDS, Redis, and EC2',
    ],
    caseStudy: [
      { label: 'Launch', text: 'Our team built and launched the service within one month. I owned the backend API and AWS infrastructure through launch and continued to handle traffic surges and maintenance afterward.' },
      { label: 'Challenge', text: 'Sudden traffic spikes meant handling legitimate requests and attack traffic at the same time.' },
      { label: 'Implementation', text: 'I set up a Go/Fiber API server, PostgreSQL, Redis, and AWS infrastructure. I distributed database writes from the public API and used FakeToken and AWS WAF to mitigate DDoS attacks.' },
      { label: 'Operations', text: 'I continued maintaining the service as a freelancer, resizing RDS and Redis resources and building APIs for advertising.' },
    ],
    linkLabels: ['Visit the service', 'App Store'],
  },
  hype: {
    name: 'HYPE · Anonymous compliments app',
    context: 'Unboxers · Built and launched within one month · 2023 service results',
    title: 'No. 1 overall on Korea’s App Store for 17 days.',
    description: 'More than 600,000 people used this app to vote anonymously on compliments. I owned the backend and AWS infrastructure, improving database performance and operations as the app grew.',
    role: 'Backend development · Database performance · Infrastructure operations',
    highlights: [
      'Built and launched within one month, then led performance tuning and operations',
      'Set up AWS infrastructure with Aurora and EC2 Auto Scaling',
      'Improved response times with Redis caching',
      'Ran online schema migrations on large tables with Percona',
    ],
    caseStudy: [
      { label: 'Launch', text: 'Our team built and launched the app within one month. I owned the backend API and infrastructure through launch, then kept the service running and improved performance as usage grew.' },
      { label: 'Implementation and operations', text: 'I built and operated a Django/DRF API, a MySQL database, and AWS infrastructure. I set up Aurora and EC2 Auto Scaling, improved Redis caching, and used Percona for online schema migrations on large tables.' },
      { label: 'Service results', text: 'In 2023, HYPE held the top overall spot on Korea’s App Store for 17 days and reached over 600,000 users in May alone. I built and ran the backend.' },
    ],
    linkLabels: ['Coverage of the app’s results', 'Company website'],
  },
  'legal-rag': {
    name: 'Legalize KR · Legal research with RAG',
    context: 'Technical project · Prototype',
    title: 'Legal answers with citations and a reference date.',
    description: 'I built a system that searches statutes and case law using Legalize KR data and cites its sources. I implemented the search pipeline, chat API, and web interface.',
    role: 'Rust search and response pipeline · MCP integration · Chat API and UI',
    highlights: [
      'Parsed, chunked, and indexed statutory provisions and court decisions',
      'Integrated fff-mcp to search local statute and case law files',
      'Filtered sources by the reference date and cited them in answers',
      'Streamed responses and restored job state after reconnection',
    ],
    caseStudy: [
      { label: 'Challenge', text: 'Readers needed to verify each answer against its sources. The system also had to exclude statutes and rulings that came after the reference date.' },
      { label: 'Implementation', text: 'I parsed and chunked the existing Legalize KR legal corpus and indexed it in Qdrant. I filtered retrieved provisions and court decisions by the reference date and attached citations to answers.' },
      { label: 'MCP integration', text: 'I integrated fff-mcp for local statute and case law search, with ripgrep and walkdir as fallbacks. Search results are cached in Redis for reuse.' },
      { label: 'Interface', text: 'I built a Rust API that connects to a local model runtime and a chat UI in SolidJS. The interface recovers job state after a streaming connection drops.' },
    ],
    linkLabels: [],
  },
};

export const experienceTranslations = {
  'contents-technologies': {
    period: 'Mar 2026 — Present',
    description: 'I connect financial records across the company and its subsidiaries to support due diligence. I also build tools that let the finance team automate recurring work.',
    workAreas: [
      { title: 'Financial due diligence with an internal MCP server', text: 'I connected general ledgers and music royalty statements to an internal MCP server so users could look up revenue by track and month in chat and trace figures to source documents. I also analyzed how track revenue changed in the years after release. The external accountants conducting sell-side due diligence were the main users, and our finance team used it as well. The accountants credited the tool with helping them complete the engagement within a month.' },
      { title: 'Finance automation', text: 'I built a Rust and SolidJS platform where finance staff can describe a tool to an AI assistant, preview it, and publish it after code review. I also automated a billing workflow that checks amounts on sales requests and issues tax invoices once the accounting entries are posted.' },
      { title: 'Meeting recording and transcription', text: 'I integrated online meeting transcripts with our internal MCP server so staff can search past discussions. For in-person meetings, I’m preparing recorder setups for individual users and planning how to import recordings and transcripts with the appropriate access permissions.' },
    ],
  },
  freelance: {
    company: 'Freelance',
    period: 'Dec 2025 — Feb 2026',
    description: 'I maintained an existing service and built a learning app from client to server.',
    details: [
      'Maintained the Deco My Tree server, mitigated DDoS attacks, and resized RDS and Redis resources',
      'Built the React Native app, admin web interface, and FastAPI server for Uphill',
      'Used a React Native bridge to let students write answers with Apple Pencil',
    ],
  },
  unboxers: {
    period: 'Sep 2022 — Sep 2024',
    description: 'As a co-founder and the company’s only backend engineer, I designed, deployed, and ran APIs and infrastructure for more than 10 services.',
    details: [
      'Built and launched Deco My Tree and HYPE within one month each, owning the backend and infrastructure',
      'Supported HYPE as it grew and held the top overall spot on Korea’s App Store for 17 days',
      'Owned server setup, performance tuning, traffic management, and ongoing operations',
    ],
    achievement: {
      title: '₩1.4 billion in seed funding',
      description: 'With participation from Base Investment, Mirae Asset Venture Investment, and Goodwater Capital',
    },
  },
};

export const moreWorkTranslations = {
  concept: {
    type: 'AI profile photo app',
    description: 'Built the asynchronous processing pipeline and infrastructure for an AI profile photo app used by more than 100,000 people.',
  },
  uphill: {
    type: 'Practice app for students',
    description: 'Built Apple Pencil support for writing answers, a web dashboard for teachers, an API server, and AWS infrastructure.',
  },
  inbrain: {
    name: 'Idegup Academy',
    type: 'Math learning program',
    description: 'Built an algorithm that selects problems based on student proficiency, along with a Django web application and AWS infrastructure.',
  },
};

export const capabilityDescriptions = {
  '01': 'I design APIs and databases, deploy services, and keep them running through traffic spikes.',
  '02': 'I build data pipelines and search tools that let people verify answers against their sources.',
  '03': 'I draw on my experience as a co-founder and developer to build interfaces for day-to-day work.',
};
