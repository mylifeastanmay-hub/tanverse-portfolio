export type ProjectArtworkKey =
  | 'tredmart'
  | 'aegis'
  | 'sentinel'
  | 'anantam'
  | 'resumefit'
  | 'meshweaver'
  | 'lumenwall'
  | 'clauseshield'
  | 'evalforge';

export interface ProjectItem {
  id: string;
  num: string;
  name: string;
  category: string;
  year: string;
  summary: string;
  problem: string;
  system: string;
  impact: string;
  liveUrl: string;
  githubUrl?: string; // Strictly omitted for Tredmart
  tech: string[];
  metrics: string[];
  artworkKey: ProjectArtworkKey;
  themeMode: 'dark' | 'light';
  column: 'left' | 'right';
}

export interface CapabilityItem {
  num: string;
  title: string;
  summary: string;
  details: string[];
  stack: string;
}

export interface ProofRow {
  index: string;
  organization: string;
  role: string;
  category: string;
  period: string;
  count: string;
  verifyUrl?: string;
}

export const CURATED_PROJECTS: ProjectItem[] = [
  {
    id: 'tredmart',
    num: '01',
    name: 'Tredmart',
    category: 'Live Commerce',
    year: '2026',
    summary: 'Modern electronics and appliances storefront built for genuine product discovery, live inventory sync, and mobile-first checkout.',
    problem: 'Indian online electronics buyers face cluttered marketplaces, inconsistent product photography, and stale pricing across categories from flagship devices to under-₹2,000 essentials.',
    system: 'Production storefront engineered with studio-verified photography, structured catalog browsing, live inventory synchronization, and a dedicated operations console for order and catalog control.',
    impact: 'Live commercial storefront serving genuine electronics and home appliances across desktop and mobile.',
    liveUrl: 'https://tredmart.com',
    // Strictly NO GitHub link for Tredmart
    tech: ['Next.js', 'Live Inventory', 'Operations Console', 'Responsive Commerce'],
    metrics: ['Live on tredmart.com', 'Verified Studio Catalog', 'Under-₹2,000 Essentials'],
    artworkKey: 'tredmart',
    themeMode: 'dark',
    column: 'left',
  },
  {
    id: 'aegis-gateway',
    num: '02',
    name: 'AegisGateway',
    category: 'Zero-Trust LLM Proxy',
    year: '2026',
    summary: 'Zero-trust AI API gateway delivering reversible PII redaction, prompt-injection defense, semantic caching, and circuit-breaker failover.',
    problem: 'Enterprise teams sending raw prompts to external LLMs risk leaking credit cards, Aadhaar/PAN IDs, API keys, and JWTs while paying repeatedly for identical completions and suffering single-provider outages.',
    system: 'FastAPI async streaming proxy backed by reversible surrogate-token PII sanitization, SHA-256 + Jaccard semantic caching, token-bucket rate limiting, and multi-provider failover — paired with an interactive Telemetry Control Plane.',
    impact: 'Sub-5ms cached responses, reversible compliance-safe redaction, and automated upstream failover verified by automated test suites.',
    liveUrl: 'https://aegis-gateway-app.vercel.app',
    githubUrl: 'https://github.com/mylifeastanmay-hub/aegis-gateway',
    tech: ['FastAPI', 'Redis', 'Docker', 'TypeScript', 'React', 'Pytest'],
    metrics: ['<5ms Cache Hit', 'Luhn + Aadhaar + Key Redaction', 'Auto Failover'],
    artworkKey: 'aegis',
    themeMode: 'dark',
    column: 'right',
  },
  {
    id: 'sentinel-swarm',
    num: '03',
    name: 'Sentinel Swarm',
    category: 'On-Device Edge AI',
    year: '2026',
    summary: 'Zero-cloud bilingual scam and deepfake voice guardian running INT8 quantized ExecuTorch inference entirely on the edge.',
    problem: 'Digital arrest fraud, Hinglish social-engineering calls, and synthetic voice impersonation exploit real-time urgency while cloud detection pipelines compromise call privacy and add lethal latency.',
    system: 'Compact `.pte` INT8 quantized neural binaries paired with an in-browser English + Hindi/Hinglish threat analyzer and Web Audio FFT spectral artifact inspector operating with zero network egress.',
    impact: '2.84ms median inference, 155 KB core binary, and actionable India Cybercrime (1930) evidence export.',
    liveUrl: 'https://sentinel-swarm-app.vercel.app',
    githubUrl: 'https://github.com/mylifeastanmay-hub/sentinel-swarm',
    tech: ['PyTorch ExecuTorch', 'INT8 Quantization', 'Web Audio FFT', 'FastAPI', 'TypeScript'],
    metrics: ['2.84ms Inference', '155 KB Binary', '0 KB Cloud Egress'],
    artworkKey: 'sentinel',
    themeMode: 'dark',
    column: 'left',
  },
  {
    id: 'anantam-agri',
    num: '04',
    name: 'Anantam Agri',
    category: 'UAV Agritech Suite',
    year: '2026',
    summary: 'Precision agriculture telemetry and real client-side leaf pathology analyzer engineered for targeted drone spraying.',
    problem: 'Blanket pesticide spraying wastes up to 40% of chemical inputs, degrades soil health, and delays early detection of cotton leaf curl, blight, and nitrogen chlorosis across large farm parcels.',
    system: 'Mobile-first agronomy console combining interactive multi-sector NDVI parcel telemetry, targeted spray ROI modeling, and a real HTML5 Canvas vegetation engine computing Excess Green (ExG) and GRVI stress masks on uploaded leaf images.',
    impact: 'Converts aerial/field captures into actionable per-hectare spray prescriptions and printable agronomy reports.',
    liveUrl: 'https://anantam-agri-dashboard.vercel.app',
    githubUrl: 'https://github.com/mylifeastanmay-hub/anantam-agri-dashboard',
    tech: ['React 18', 'Recharts', 'Canvas ExG/GRVI', 'Tailwind CSS', 'Vite'],
    metrics: ['Live Pixel ExG/GRVI', '16-Sector NDVI Grid', 'Spray ROI Engine'],
    artworkKey: 'anantam',
    themeMode: 'light',
    column: 'right',
  },
  {
    id: 'resumefit-ai',
    num: '05',
    name: 'ResumeFit AI',
    category: 'ATS Career Engine',
    year: '2026',
    summary: 'Client-side PDF resume analyzer, multi-factor ATS fitment scorer, XYZ bullet rewriter, and print-ready resume builder.',
    problem: 'Qualified candidates get silently filtered out by opaque applicant tracking parsers due to missing multi-word skills, passive bullets, weak quantification, and broken PDF layouts.',
    system: 'Browser-native PDF.js extraction coupled with an n-gram/TF-IDF skill gap engine, passive-verb detector, interactive XYZ impact rewriter with live score recalculation, and clean single-column A4 PDF export.',
    impact: 'Zero-upload privacy for candidate resumes with transparent scoring across Workday/Greenhouse-safe layouts.',
    liveUrl: 'https://resumefit-ats.vercel.app',
    githubUrl: 'https://github.com/mylifeastanmay-hub/ai-resume-builder',
    tech: ['TypeScript', 'PDF.js', 'NLP / TF-IDF', 'React 18', 'Python Serverless'],
    metrics: ['Client-Side PDF Parse', 'XYZ Bullet Rewriter', 'A4 ATS Export'],
    artworkKey: 'resumefit',
    themeMode: 'light',
    column: 'left',
  },
  {
    id: 'meshweaver',
    num: '06',
    name: 'MeshWeaver',
    category: 'P2P Kademlia Mesh',
    year: '2026',
    summary: 'Zero-dependency Python asynchronous task broker with 160-bit Kademlia DHT routing, gossip load balancing, and self-healing failover.',
    problem: 'Edge clusters and micro-server fleets rarely have the RAM or ops budget for centralized brokers like RabbitMQ or Redis, leaving workloads vulnerable to single points of failure.',
    system: 'Pure Python asyncio P2P mesh using 160-bit XOR k-bucket routing, HMAC-SHA256 task signing, and CPU-aware gossip — accompanied by a live interactive drafting-blueprint simulator running real browser compute tasks.',
    impact: 'Zero central broker memory overhead, O(log N) peer discovery, and automatic sub-3s worker dropout recovery.',
    liveUrl: 'https://meshweaver-dht.vercel.app',
    githubUrl: 'https://github.com/mylifeastanmay-hub/meshweaver',
    tech: ['Python Asyncio', 'Kademlia DHT', 'Gossip Protocol', 'HMAC-SHA256', 'Web Crypto'],
    metrics: ['0 MB Broker RAM', '160-Bit XOR Routing', 'Self-Healing <3s'],
    artworkKey: 'meshweaver',
    themeMode: 'dark',
    column: 'right',
  },
  {
    id: 'lumenwall-studio',
    num: '07',
    name: 'LumenWall',
    category: 'Live Video Wallpaper SaaS',
    year: '2026',
    summary: 'HD glassmorphism live video wallpaper studio and native Windows WorkerW desktop engine with zero-seam periodic shaders, WCAG icon contrast balancing, and battery-aware auto-pause.',
    problem: 'Browsers are sandboxed from setting OS desktop wallpapers, while third-party live wallpaper apps drain laptop batteries, show jarring loop seams, and wash out desktop icon labels behind bright moving video.',
    system: 'Backed by an 11-paper review (Video Textures, Eulerian Motion Fields, Text2Cinemagraph, Mobius, RAFT, LPIPS, DISTS, VMAF). Combines 6 real 60fps WebGL2 periodic shaders, user video/photo MSE loop optimizer, real-time WCAG 2.1 contrast scrim balancing, MediaRecorder HD export, and a native Python Win32 WorkerW engine with localhost companion bridge and HKCU startup persistence.',
    impact: 'Freemium SaaS ($7/mo / ₹299/mo Pro) + 80/20 creator shader marketplace; verified by 13/13 frontend tests and 17/17 Win32 engine pytest checks.',
    liveUrl: 'https://lumenwall-studio.vercel.app',
    githubUrl: 'https://github.com/mylifeastanmay-hub/lumenwall-studio',
    tech: ['WebGL2 GLSL', 'React 18', 'MediaRecorder', 'Python Win32 WorkerW', 'PowerShell', 'Pytest'],
    metrics: ['11 Papers Reviewed', '60fps Zero-Seam WebGL2', 'Native Win32 WorkerW'],
    artworkKey: 'lumenwall',
    themeMode: 'dark',
    column: 'left',
  },
  {
    id: 'clauseshield-ai',
    num: '08',
    name: 'ClauseShield AI',
    category: 'Legal AI Risk Engine',
    year: '2026',
    summary: 'Zero-upload PDF contract risk scanner with CUAD 14-class verbatim span citations, deontic obligation asymmetry scoring, and v1-vs-v2 redline diff risk detection.',
    problem: 'General LLMs hallucinate legal citations, miss lopsided deontic obligations (shall vs sole discretion), and force teams to upload confidential agreements to opaque third-party clouds.',
    system: 'Grounded in 11 peer-reviewed Legal NLP papers (CUAD, ContractNLI, CLAUDETTE, LEGAL-BERT, LexGLUE, LegalBench, MAUD, Large Legal Fictions, LEDGAR, ACORD, Defeasible Deontic Logic). Executes browser-native PDF.js extraction (1.23 MB bundled worker), 14-category risk scoring with exact offsets, balanced counter-clause redline playbook, LCS word-level v1-vs-v2 risk-delta diff, and printable/Markdown/JSON memos.',
    impact: 'Direct B2B/Founder SaaS ($19/mo Solo, $79/seat Team) with zero server upload; 0 false positives on balanced mutual clauses verified across 8/8 unit tests.',
    liveUrl: 'https://clauseshield-ai.vercel.app',
    githubUrl: 'https://github.com/mylifeastanmay-hub/clauseshield-ai',
    tech: ['TypeScript', 'PDF.js Worker', 'CUAD Taxonomy', 'Deontic NLP', 'LCS Redline Diff', 'Vitest'],
    metrics: ['11 Papers Reviewed', 'Zero-Upload PDF Parse', '14-Class Verbatim Cite'],
    artworkKey: 'clauseshield',
    themeMode: 'light',
    column: 'right',
  },
  {
    id: 'evalforge-rag',
    num: '09',
    name: 'EvalForge',
    category: 'LLM & RAG Eval SaaS',
    year: '2026',
    summary: 'Deterministic atomic claim hallucination auditor, Lost-in-the-Middle context-position heatmap, CI batch regression runner, and FrugalGPT cost-quality router.',
    problem: 'LLM-as-a-Judge evaluation is slow, biased, and costly, while RAG pipelines fail silently on middle-of-context evidence and overpay by sending trivial queries to frontier models.',
    system: 'Synthesized from 11 papers (RAGAS, FActScore, SelfCheckGPT, HaluEval, Lost in the Middle, ARES, AlignScore, MiniCheck, FrugalGPT, RouteLLM, LLM-as-a-Judge). Performs sub-10ms numeric/negation/entity claim verification with chunk citations, empirical U-curve attention plotting with Edges-First reordering, JSONL/CSV batch CI diffing with JUnit XML export, and Pareto routing across 6 model tiers plus optional session-only BYOK judge mode.',
    impact: 'Developer SaaS & CI metering ($29/mo Pro, $199/mo Enterprise CI Gate); 13/13 unit tests passed including formula-injection-safe CSV & XML escaping.',
    liveUrl: 'https://evalforge-rag.vercel.app',
    githubUrl: 'https://github.com/mylifeastanmay-hub/evalforge-rag',
    tech: ['React 18', 'TypeScript', 'Recharts', 'TF-IDF Grounding', 'JUnit CI XML', 'Vitest'],
    metrics: ['11 Papers Reviewed', '<10ms Claim Grounding', 'FrugalGPT Cost Router'],
    artworkKey: 'evalforge',
    themeMode: 'dark',
    column: 'left',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    num: '01',
    title: 'Edge AI + Machine Learning',
    summary: 'Quantized neural models that run locally in milliseconds without sending private data to third-party clouds.',
    details: [
      'PyTorch to ExecuTorch INT8 compilation for compact mobile and edge deployment.',
      'Bilingual NLP threat modeling, TF-IDF fitment engines, and vegetation index analysis.',
      'Reproducible latency, RAM, and energy profiling across real hardware constraints.',
    ],
    stack: 'Python · PyTorch · ExecuTorch · Scikit-Learn · OpenCV',
  },
  {
    num: '02',
    title: 'AI Security + Infrastructure',
    summary: 'Hardened control planes that keep enterprise LLM deployments compliant, fast, and cost-predictable.',
    details: [
      'Reversible surrogate-token PII and secret redaction before prompts leave your perimeter.',
      'Prompt-injection scoring, semantic caching, and token-bucket rate enforcement.',
      'Automated circuit-breaker failover with structured audit logging and test suites.',
    ],
    stack: 'FastAPI · Redis · Docker · Pytest · Zero-Trust Proxy Design',
  },
  {
    num: '03',
    title: 'Distributed Protocols',
    summary: 'Decentralized networking primitives engineered to eliminate single points of failure at the edge.',
    details: [
      '160-bit Kademlia DHT routing tables with logarithmic peer lookup.',
      'Gossip-based CPU/memory telemetry and load-aware task dispatch.',
      'HMAC-SHA256 authenticated RPC payloads and automatic dropout recovery.',
    ],
    stack: 'Python Asyncio · UDP/TCP Sockets · Kademlia · Web Crypto',
  },
  {
    num: '04',
    title: 'Full-Stack + Live Commerce',
    summary: 'Production web products built end-to-end with clean architecture, real databases, and mobile speed.',
    details: [
      'Commercial storefronts with live inventory synchronization and operations tooling.',
      'Responsive React + TypeScript interfaces engineered from 375px mobile to wide desktop.',
      'REST APIs backed by PostgreSQL, SQLite, and automated deployment pipelines.',
    ],
    stack: 'React 18 · TypeScript · Next.js · Node.js · PostgreSQL',
  },
  {
    num: '05',
    title: 'Product Design + Growth',
    summary: 'Turning complex technical systems into calm, legible software that users trust immediately.',
    details: [
      'Editorial typography, strict grid systems, and domain-specific design languages.',
      'Cross-functional leadership across technical workshops, sponsorship outreach, and live events.',
      'Rapid iteration from problem framing to shipped, market-ready releases.',
    ],
    stack: 'Design Systems · Tailwind CSS · Technical Marketing · Leadership',
  },
];

export const PROOF_LEDGER: ProofRow[] = [
  {
    index: '01',
    organization: 'Future Interns',
    role: 'Prompt Engineering & AI Intern',
    category: 'Internship · CIN: FIT/AUG26/PE3831',
    period: '2026',
    count: '01',
    verifyUrl: 'https://github.com/mylifeastanmay-hub/FUTURE_PE_01',
  },
  {
    index: '02',
    organization: 'ZeTheta / EduForge',
    role: 'Lead Module Builder & Contributor',
    category: 'Engineering',
    period: '2026',
    count: '02',
    verifyUrl: 'https://github.com/mylifeastanmay-hub/anantam-agri-dashboard',
  },
  {
    index: '03',
    organization: 'Google · Coursera',
    role: 'AI Fundamentals',
    category: 'Verified Credential',
    period: '2026',
    count: '03',
    verifyUrl: 'https://coursera.org/verify/NFAGLH20ZUAB',
  },
  {
    index: '04',
    organization: 'Google · Coursera',
    role: 'Google AI Professional Track',
    category: 'Credential Track',
    period: '2026',
    count: '04',
    verifyUrl: 'https://coursera.org/verify/NFAGLH20ZUAB',
  },
  {
    index: '05',
    organization: 'Meta · Coursera',
    role: 'Android Mobile Application Development',
    category: 'Credential',
    period: '2026',
    count: '05',
    verifyUrl: 'https://www.coursera.org/learn/introduction-to-android-mobile-application-development',
  },
  {
    index: '06',
    organization: 'App Development Club',
    role: 'Marketing Specialist · NMIMS Shirpur',
    category: 'Leadership',
    period: '2025–Now',
    count: '06',
  },
  {
    index: '07',
    organization: 'AMBIORA TechFest',
    role: 'Associate Core — Marketing',
    category: 'Leadership',
    period: '2026',
    count: '07',
  },
  {
    index: '08',
    organization: 'Protsahan',
    role: 'Marketing Core',
    category: 'Leadership',
    period: '2026',
    count: '08',
  },
  {
    index: '09',
    organization: 'Prarambh 2025',
    role: 'Event Management Head · NMIMS Shirpur',
    category: 'Operations',
    period: '2025',
    count: '09',
  },
];

export const CONTACT_DETAILS = {
  name: 'Tanmay Atul Dhoot',
  brand: 'Tanverse',
  education: "B.Tech AIML · SVKM's NMIMS MPSTME, Shirpur (2024–2028)",
  location: 'Shirpur / Bengaluru, India',
  primaryEmail: 'tanmayverse776@gmail.com',
  directEmail: 'mylifeastanmay@gmail.com',
  githubUrl: 'https://github.com/mylifeastanmay-hub',
  linkedinUrl: 'https://linkedin.com/in/tanmaydhoot',
  resumeUrl: 'https://github.com/mylifeastanmay-hub/resume/raw/main/resume.pdf',
};
