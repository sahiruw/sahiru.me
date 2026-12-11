// Other engineering work, shown on /projects for technical buyers.
// The restaurant ordering project lives at /work/restaurant-ordering.
// Content rule: no metrics here unless they are verified (e.g. stated in the résumé).
export const projects = [
  {
    id: 2,
    title: "Deplora: AI-Assisted Deployment Pipelines",
    category: "AI Engineering & DevOps",
    imageUrl: "/projects/deplora.png",
    shortDescription: "A research system that reads a codebase and a plain-language request, then generates and checks cloud deployment pipelines. Published at MERCon 2025 (IEEE).",
    tags: ["Python", "FastAPI", "LangChain", "Neo4j", "Terraform", "Gemini API"],
    urls: [
      {
        title: "IEEE Paper / Code",
        url: "https://github.com/sahiruw/deplora",
        type: "codebase",
      },
    ],
    color: "#1E1B4B",
    problem: "Setting up deployments is slow when developers have to hand-write infrastructure code and CI/CD pipelines for each cloud environment.",
    solution: "Built Deplora, a deployment assistant that works out intent from a plain-language request and the codebase structure, then generates Terraform scripts and GitHub Actions workflows.",
    architecture: "FastAPI backend with LangChain and graph-based retrieval (Neo4j). Intent classification and LLM reasoning produce infrastructure code that is validated before use.",
    results: [
      "Research published at the MERCon 2025 IEEE conference",
      "Static checks catch security misconfigurations before deployment",
      "Generated pipelines are validated, not just generated"
    ],
    challenges: "Making sure generated infrastructure code was valid and safe. Solved with deterministic static-analysis checks on every output.",
    lessonsLearned: "Generated code is only useful when a deterministic check stands between it and production."
  },
  {
    id: 3,
    title: "Supply Chain Staging & Integration Services",
    category: "Backend & Enterprise Integrations",
    imageUrl: "/projects/BAirways.jpg",
    shortDescription: "Backend services and staging databases for enterprise warehouse logistics at a large food distributor.",
    tags: ["Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "PL/pgSQL", "AWS"],
    urls: [
      {
        title: "Project Details",
        url: "/projects/3",
        type: "casestudy",
      },
    ],
    color: "#064E3B",
    problem: "Legacy warehouse management interfaces struggled with peak transaction spikes, which delayed data synchronization and order fulfillment.",
    solution: "Event-driven middleware with Kafka and tuned PL/pgSQL procedures to buffer, transform and load shipment records as they arrive.",
    architecture: "Spring Boot services communicating asynchronously through Apache Kafka. PostgreSQL staging database with stored procedures and automated archiving.",
    results: [
      "Event-driven buffering between modern services and legacy systems",
      "Bulk loads no longer lock the staging database",
      "Automated archiving keeps staging tables lean"
    ],
    challenges: "Preventing database locks during bulk record loads. Solved with partitioned tables and asynchronous batching.",
    lessonsLearned: "When modern services meet legacy systems, a buffer between them is not optional."
  },
  {
    id: 4,
    title: "Cloud Governance & Cost Controls",
    category: "Cloud Infrastructure & DevOps",
    imageUrl: "/projects/poapp.jpg",
    shortDescription: "Automated cloud governance, security checks and faster machine-image builds for a financial technology platform.",
    tags: ["AWS", "Terraform", "Packer", "Cloud Custodian", "OWASP ZAP", "Datadog"],
    urls: [
      {
        title: "Project Details",
        url: "/projects/4",
        type: "casestudy",
      },
    ],
    color: "#312E81",
    problem: "Unused cloud resources in development sandboxes drove up costs, and manual security checks slowed releases.",
    solution: "Policy-driven governance that cleans up unused resources automatically, OWASP ZAP security scans in CI/CD, and optimized machine-image builds.",
    architecture: "Modular Terraform. Cloud Custodian policies running on AWS Lambda. Packer pipelines for machine images.",
    results: [
      "Unused sandbox resources cleaned up automatically",
      "Security scanning built into every deployment pipeline",
      "AMI build times cut by 62.5% with Packer optimizations"
    ],
    challenges: "Enforcing governance without disrupting developers. Solved with Slack alerts before any resource is removed.",
    lessonsLearned: "Governance works when developers get a warning and a way to opt out, not a surprise."
  },
  {
    id: 5,
    title: "Google Workspace & Office Automation",
    category: "Business Automation",
    imageUrl: "/projects/BAirways.jpg",
    shortDescription: "Freelance automation work for clients around the world: Google Sheets, Apps Script, Excel VBA and REST API integrations.",
    tags: ["Google Apps Script", "VBA", "Python", "REST APIs", "Google Sheets"],
    urls: [
      {
        title: "Project Details",
        url: "/projects/5",
        type: "casestudy",
      },
    ],
    color: "#701A75",
    problem: "Teams spent hours copying data out of emails, converting PDF invoices and updating spreadsheets by hand.",
    solution: "Scripts, webhooks and add-ins that move data from email into spreadsheets, generate PDFs and connect to outside CRMs and APIs.",
    architecture: "Google Apps Script triggers, small Python services and Excel VBA macros calling REST APIs.",
    results: [
      "Manual copy-paste replaced with scheduled and event-driven scripts",
      "PDF documents generated straight from sheet data",
      "Spreadsheets connected to CRMs and other outside systems"
    ],
    challenges: "Staying within Apps Script execution quotas on busy days. Solved with batching and exponential backoff retries.",
    lessonsLearned: "Small automations pay off fastest when they target one repetitive task at a time."
  },
  {
    id: 6,
    title: "Documentation Search Assistant (RAG)",
    category: "AI Engineering & Vector Search",
    imageUrl: "/projects/deplora.png",
    shortDescription: "A retrieval-augmented assistant that lets support teams ask questions about technical documentation in plain language.",
    tags: ["Python", "FastAPI", "LangChain", "Pinecone", "OpenAI API", "Docker"],
    urls: [
      {
        title: "Project Details",
        url: "/projects/6",
        type: "casestudy",
      },
    ],
    color: "#042F2E",
    problem: "Support engineers lost time hunting for policies and technical guidelines spread across many PDF manuals.",
    solution: "A retrieval pipeline that indexes company documents and answers questions with page citations.",
    architecture: "LangChain retrieving from a Pinecone vector index, with answers generated behind a FastAPI backend.",
    results: [
      "Answers include citations back to the source page",
      "New documents are indexed without code changes",
      "Layout-aware parsing keeps tables intact"
    ],
    challenges: "Splitting mixed-format PDFs without losing table context. Solved with layout-aware PDF parsing.",
    lessonsLearned: "In document search, how you split the documents matters more than which model you use."
  }
];
