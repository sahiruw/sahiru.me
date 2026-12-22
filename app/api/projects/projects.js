// Other engineering work, shown on /projects for technical buyers.
// The restaurant ordering project lives at /work/restaurant-ordering.
// Content rule: no metrics here unless they are verified (e.g. stated in the résumé).
export const projects = [
  {
    id: 2,
    crate: 'c-blue',
    art: "A command prompt built from crates, with rows of stacked crates behind it",
    title: "Deplora: AI-Assisted Deployment Pipelines",
    category: "AI Engineering & DevOps",
    shortDescription: "A research system that reads a codebase and a plain-language request, then plans a cloud deployment, writes the files and runs the pipeline. Led to a paper at MERCon 2025 (IEEE).",
    tags: ["Python", "FastAPI", "Next.js", "Neo4j", "Terraform", "Jenkins", "Docker"],
    links: [
      { title: "Read the paper (MERCon 2025, IEEE)", url: "https://doi.org/10.1109/MERCon67903.2025.11217057" },
      { title: "See the code on GitHub", url: "https://github.com/orgs/Deplora-Tech/repositories" },
    ],
    images: [
      { src: "/projects/deplora-screen.webp", width: 1600, height: 900, alt: "Deplora's start screen, asking what do you want to build, with suggestions such as generating a Docker deployment plan" },
    ],
    // Facts checked against the Deplora-Tech repositories in December 2026.
    problem: "Setting up deployments is slow when developers have to hand-write infrastructure code and CI/CD pipelines for each cloud environment.",
    solution: "Built Deplora with two teammates as our final-year research project. You describe the deployment you want in a chat. Deplora works out the intent, analyzes the repository, and writes the Dockerfile, Terraform and Jenkinsfile.",
    architecture: "A Next.js chat interface over FastAPI services. A knowledge graph in Neo4j learns preferences, such as cloud provider or database, for each user, project and organization. Before writing Terraform, Deplora looks up the documentation for the resources it plans to use. Jenkins then runs the pipeline.",
    results: [
      "A paper on intent classification for deployment plans, published at MERCon 2025 (IEEE)",
      "One chat covers planning, changing and running a deployment",
      "Plans take earlier preferences into account"
    ],
  },
  {
    id: 3,
    crate: 'c-yellow',
    art: "Three lines of crates feeding one large stack, with a single line leaving it",
    title: "Supply Chain Staging & Integration Services",
    category: "Backend & Enterprise Integrations",
    shortDescription: "Backend services and staging databases for enterprise warehouse logistics at a large food distributor.",
    tags: ["Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "PL/pgSQL", "AWS"],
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
    crate: 'c-red',
    art: "A tall stack of crates beside one less than half its height",
    title: "Cloud Governance & Cost Controls",
    category: "Cloud Infrastructure & DevOps",
    shortDescription: "Automated cloud governance, security checks and faster machine-image builds for a financial technology platform.",
    tags: ["AWS", "Terraform", "Packer", "Cloud Custodian", "OWASP ZAP", "Datadog"],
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
    crate: 'c-white',
    art: "A spreadsheet built from crates, with some cells raised",
    title: "Google Workspace & Office Automation",
    category: "Business Automation",
    shortDescription: "Freelance automation work for clients around the world: Google Sheets, Apps Script, Excel VBA and REST API integrations.",
    tags: ["Google Apps Script", "VBA", "Python", "REST APIs", "Google Sheets"],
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
    crate: 'c-ink',
    art: "A wall of white crates with one yellow crate pulled out",
    title: "Documentation Search Assistant (RAG)",
    category: "AI Engineering & Vector Search",
    shortDescription: "A retrieval-augmented assistant that lets support teams ask questions about technical documentation in plain language.",
    tags: ["Python", "FastAPI", "LangChain", "Pinecone", "OpenAI API", "Docker"],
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
  },
  // Facts for 7 and 8 come from the CV and the project code.
  {
    id: 7,
    crate: 'c-yellow',
    art: "A speech bubble built from crates, with a white cross on it",
    title: "Medicare Assistance Platform",
    category: "Full-Stack Web & AWS",
    shortDescription: "A web platform that helps senior citizens understand health insurance, with an AI assistant, guides and a way to reach an advisor.",
    tags: ["Next.js", "FastAPI", "OpenAI API", "Amazon Cognito", "SES", "S3", "ECS", "Docker"],
    problem: "Choosing a health insurance plan means comparing plan types, doctors and prescriptions. The platform gives seniors one place to ask questions, read plain guides and contact an advisor.",
    solution: "Contributed secure sign-in, real-time chat and the AWS deployment. Visitors can ask the assistant a question and attach files to it, browse articles and FAQs, or send a message to the team. Staff write and edit the articles and FAQs in the same site.",
    architecture: "A Next.js front end and a FastAPI backend, each in its own Docker container on Amazon ECS. GitHub Actions builds and deploys them. Amazon Cognito handles staff sign-in, SES sends contact messages and S3 stores uploaded images.",
    results: [
      "An assistant that keeps the conversation in mind when it answers",
      "Articles and FAQs that staff publish without a developer",
      "A contact form with rate limits to hold back spam"
    ],
  },
  {
    id: 8,
    crate: 'c-red',
    art: "A line of small crates linking five stops",
    title: "Post Office Management System",
    category: "Mobile App & Route Planning",
    shortDescription: "A system for handling mail and parcels, with a mobile app for postmen and dispatchers and delivery routes planned for them.",
    tags: ["React Native", "Expo", "React", "Express", "Firebase", "Google Maps"],
    images: [
      { src: "/projects/post-office-route.webp", width: 350, height: 718, alt: "The app's map with the optimized delivery route for the day" },
      { src: "/projects/post-office-details.webp", width: 350, height: 718, alt: "Details of one mail item on the map, with a switch to mark it delivered" },
      { src: "/projects/post-office-signature.webp", width: 350, height: 718, alt: "Taking the receiver's signature on the phone" },
      { src: "/projects/post-office-bundle.webp", width: 350, height: 718, alt: "Scanning mail items into a bundle for dispatch" },
    ],
    phones: true,
    imagesCaption: "Screens from the postman app, shown with test data.",
    problem: "A postman needs to know which items to deliver and in what order, and the post office needs to know what happened to each one.",
    solution: "Contributed to the postman mobile app, the admin portal and the backend. Postmen follow the day's route on a map, collect signatures and note failed deliveries. Dispatchers scan barcodes to pack mail into bundles and to accept bundles that arrive.",
    architecture: "A React Native app and a React admin portal over Firebase, with an Express service that plans routes. For each postman, it measures the distances between addresses and orders the stops with the Christofides algorithm and simulated annealing.",
    results: [
      "Each postman gets an ordered route, which also opens in Google Maps",
      "Signatures are captured on the phone for registered items",
      "Scanning the wrong barcode into a bundle shows a warning"
    ],
  }
];
