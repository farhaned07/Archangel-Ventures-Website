export const brand = {
  positioning: "Engineering capability for critical missions.",
  tagline: "When the mission matters, Archangel deploys.",
  location: "Bangkok · Southeast Asia",
} as const;

export const capabilities = [
  {
    "id": "forward-deployed-engineering",
    "number": "01",
    "title": "Forward Deployed Engineering",
    "short": "Engineering embedded in your operation.",
    "what": "Technical ownership from discovery through production and ongoing maintenance.",
    "why": "Close the gap between a business objective and an operating system.",
    "how": "Define acceptance criteria, design the architecture, build, test, integrate and maintain.",
    "diagram": "embed"
  },
  {
    "id": "ai-automation",
    "number": "02",
    "title": "Secure Intelligence",
    "short": "Intelligence within accountable systems.",
    "what": "Model integration, structured data extraction, human review, access controls and audit-oriented workflows.",
    "why": "Make intelligence usable where information and decisions matter.",
    "how": "Define data boundaries, review gates, evaluation criteria and operational monitoring; agree security requirements for each engagement.",
    "diagram": "intelligence"
  },
  {
    "id": "product-engineering",
    "number": "03",
    "title": "Systems Integration",
    "short": "Connect data, software and operations.",
    "what": "APIs, webhooks, identity, data pipelines and cloud application architecture.",
    "why": "Make fragmented software operate as one coherent system.",
    "how": "Map interfaces and permissions, implement connectors, validate handoffs and monitor failure paths.",
    "diagram": "integration"
  },
  {
    "id": "automation",
    "number": "04",
    "title": "Workflow Engineering",
    "short": "Repeatable operations with accountable handoffs.",
    "what": "Workflow orchestration, task queues, exception handling and reporting.",
    "why": "Increase operational capacity while preserving human control.",
    "how": "Map the operation, implement rules and integrations, route exceptions and test against defined scenarios.",
    "diagram": "automation"
  },
  {
    "id": "technical-advisory",
    "number": "05",
    "title": "Technical Advisory",
    "short": "Engineering decisions with clear trade-offs.",
    "what": "Architecture assessment, feasibility analysis, delivery planning and technical risk review.",
    "why": "Choose a practical path before committing to a build.",
    "how": "Assess requirements, scope dependencies, define milestones and validate technical assumptions.",
    "diagram": "advisory"
  }
] as const;

export const missions = [
  {
    "id": "care-intelligence",
    "number": "01",
    "sector": "Healthcare",
    "title": "Care intelligence",
    "name": "Care intelligence",
    "status": "Internal engineering · MVP components",
    "situation": "A consultation creates information that must remain useful throughout the care journey.",
    "objective": "Connect clinical documentation, patient-facing care plans and supervised follow-up.",
    "deployment": "Voice capture and transcription, structured clinical notes, multilingual care plans, messaging-based check-ins, nurse task queues and shared API infrastructure.",
    "outcome": "Implemented components and a synthetic workflow demonstration. No claim of clinical validation or commercial rollout.",
    "href": "/capabilities/care-intelligence.html",
    "link": "Explore clinical workflow demonstration",
    "demo": "",
    "art": "clinical",
    "summary": "Clinical documentation, multilingual care plans, LINE-based follow-up and nurse workflows.",
    "nodes": [
      "Consultation",
      "Structured note",
      "Care plan",
      "LINE follow-up",
      "Care-team review"
    ]
  },
  {
    "id": "enterprise",
    "number": "02",
    "sector": "Financial operations",
    "title": "Financial operations infrastructure",
    "name": "Financial operations",
    "status": "Technical study · Synthetic data",
    "situation": "Financial workflows require traceable decisions, reliable data exchange and exception management.",
    "objective": "Connect transaction and operational data to accountable review workflows.",
    "deployment": "Invoice matching, structured records, approval workflows, exception handling and export interfaces. Payment and ledger integration can be scoped to a client's requirements.",
    "outcome": "Interactive accounts-payable study with synthetic data. No banking, blockchain, regulated payment or client deployment claim.",
    "href": "/capabilities/ap.html",
    "link": "Explore financial workflow demonstration",
    "demo": "",
    "art": "operations",
    "summary": "Transaction workflows, reconciliation, review controls and financial system integration.",
    "nodes": [
      "Intake",
      "Match",
      "Exception",
      "Approve",
      "Export"
    ]
  },
  {
    "id": "revenue",
    "number": "03",
    "sector": "Enterprise operations",
    "title": "Connected operational systems",
    "name": "Operational systems",
    "status": "Technical study · Synthetic data",
    "situation": "Information is often fragmented across business applications and manual handoffs.",
    "objective": "Build connected operational systems that convert inputs into accountable action.",
    "deployment": "Data ingestion, APIs, qualification rules, review queues and CRM handoff interfaces.",
    "outcome": "Interactive sample workflow using synthetic data. No customer performance or savings claim.",
    "href": "/capabilities/sales.html",
    "link": "Explore operational workflow demonstration",
    "demo": "",
    "art": "revenue",
    "summary": "Connected APIs, operational intelligence, automation, human review and CRM integration.",
    "nodes": [
      "Input",
      "Normalize",
      "Process",
      "Review",
      "Handoff"
    ]
  }
] as const;

export const engagements = [
  { number:"01", name:"Mission Assessment", price:"THB 80,000", scope:"Define the objective, assess constraints and establish the next move.", deliverable:"Mission brief · Technical assessment · Deployment roadmap" },
  { number:"02", name:"Embedded Sprint", price:"THB 300,000–600,000", scope:"Focused engineering capacity for a defined initiative.", deliverable:"Working increment · Acceptance criteria · Handover" },
  { number:"03", name:"Mission Deployment", price:"From THB 1.5M", scope:"Engineering and deployment across a consequential workstream.", deliverable:"Scoped architecture · Build · Integration · Release" },
  { number:"04", name:"Strategic Advisory Retainer", price:"THB 150,000/month", scope:"Independent technical leadership on an ongoing basis.", deliverable:"Technical review · Decision support · Prioritization" },
] as const;
