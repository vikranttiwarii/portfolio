import type {
  ExperienceItem,
  PipelineSample,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Vikrant Tiwari',
  title: 'Full Stack Developer',
  experienceBadge: '4+ Years of Experience',
  availabilityBadge: 'Serving Notice Period | LWD: 31 Dec 2026 | Available to Join: 1 Jan 2027',
  location: 'Noida, Uttar Pradesh, India',
  resumeLocation: 'Noida, UP',
  email: 'vikranttiwari3536@gmail.com',
  phone: '+91-8957118758',
  githubUrl: 'https://github.com/vikranttiwarii',
  githubHandle: 'github.com/vikranttiwarii',
  linkedinUrl: 'https://linkedin.com/in/vikranttiwari3010',
  linkedinHandle: 'linkedin.com/in/vikranttiwari3010',
  portfolioUrl: 'https://vikranttiwariportfolio.netlify.app',
  portfolioHandle: 'vikranttiwariportfolio.netlify.app',
  resumeAvailability:
    'Serving Notice Period | LWD: 31 December 2026 | Available to Join: 1 January 2027',
  headline:
    'Architecting scalable enterprise web platforms, high-throughput data pipelines, and production AI workflows.',
  summary:
    'Full Stack Developer with 4+ years of hands-on experience delivering end-to-end systems across Pharmacovigilance, Enterprise HRMS, and E-commerce domains. Specialized in TypeScript, React, Angular, Node.js/NestJS, AWS cloud infrastructure, Kafka/Redis event-driven architectures, and Generative & Agentic AI (OpenAI, LangChain, RAG pipelines).',
  resumeSummary:
    'Full Stack Developer with 4+ years of experience architecting and delivering scalable, end-to-end enterprise web applications across Pharmacovigilance, HRMS, and E-commerce domains. Proficient in TypeScript, Angular, React.js, Node.js, and Nest.js, with hands-on expertise in REST/GraphQL API optimization, production stability, microservices, Redis caching, Kafka messaging, and AWS cloud services.',
  coreMetrics: [
    { label: 'Experience', value: '4+ Years' },
    { label: 'Domains Delivered', value: 'Pharma · HRMS · E-Com' },
    { label: 'Core Stack', value: 'TS · React · NestJS · AWS' },
    { label: 'Joining Availability', value: '1 Jan 2027' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'nirjai',
    company: 'Nirjai Technologies Private Limited',
    client: 'Client: Ultragenic',
    role: 'Full Stack Developer',
    period: 'Feb 2026 – Present',
    location: 'New Delhi',
    domain: 'Pharmacovigilance & Regulatory Data Engineering',
    current: true,
    summary:
      'Building mission-critical pharmacovigilance data ingestion and transformation layers for the Ultra Intake platform.',
    highlights: [
      'Architected reusable TypeScript mapper modules and PDF-to-JSON transformation pipelines to convert unstructured adverse event data into standardized formats for case safety processing and regulatory reporting.',
      'Drove development on the "Ultra Intake" Pharmacovigilance platform for Ultragenic, optimizing structured data mapping layers that power downstream UI workflows and health authority submissions.',
      'Resolved critical production issues and eliminated Node.js memory leaks in high-volume data ingestion workflows, ensuring system stability and uninterrupted submissions.',
    ],
    techStack: [
      'TypeScript',
      'React.js',
      'Node.js',
      'NestJS',
      'PDF-to-JSON Pipelines',
      'AWS Lambda & S3',
      'PostgreSQL',
    ],
  },
  {
    id: 'akrivia',
    company: 'Akrivia HCM',
    role: 'Full Stack Developer',
    period: 'Jan 2024 – Feb 2026',
    location: 'Hyderabad',
    domain: 'Enterprise HRMS Platform',
    summary:
      'Spearheaded core full-stack modules for an enterprise HRMS platform covering the employee lifecycle from onboarding to offboarding.',
    highlights: [
      'Spearheaded frontend and backend development for the core Time and Attendance module of an enterprise HRMS platform handling the employee lifecycle from onboarding to offboarding.',
      'Delivered complex calculation workflows including configurable attendance policies, auto-shift assignment, punch rounding, overtime rules, and payroll compliance.',
      'Optimized backend REST APIs and database queries for high-volume attendance and payroll calculations, reducing response latency and improving throughput.',
      'Collaborated in a 13-member cross-functional team to resolve critical production defects, fix cross-browser bugs, and streamline engineering documentation.',
    ],
    techStack: [
      'Angular',
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MySQL',
      'Redis',
      'REST APIs',
    ],
  },
  {
    id: 'sun-integrated',
    company: 'Sun Integrated Technologies & Application',
    role: 'Full Stack Developer',
    period: 'Jan 2023 – Jan 2024',
    location: 'New Delhi',
    domain: 'E-Commerce & Document Management',
    summary:
      'Delivered full-stack client applications featuring role-based access control, multi-format document storage, and responsive commerce portals.',
    highlights: [
      'Developed two major client applications—SUNIRA DESIGN (E-commerce) and DDMS (Digital Document Management System)—using Angular, Node.js, Express.js, and MongoDB.',
      'Designed responsive user and admin portals for e-commerce workflows, secure file management systems supporting multiple document formats, and optimized REST APIs.',
      'Implemented API security enhancements including role-based access control (RBAC), JWT authentication, and request validation to safeguard sensitive enterprise documents.',
    ],
    techStack: [
      'Angular',
      'Node.js',
      'Express.js',
      'MongoDB',
      'TypeScript',
      'JWT / RBAC',
      'AWS S3',
    ],
  },
];

export const ULTRA_INTAKE_SAMPLES: PipelineSample[] = [
  {
    id: 'ae-case-01',
    label: 'Adverse Event Intake (PDF Report)',
    sourceDocName: 'CIOMS_Intake_Case_UG-2026-0842.pdf',
    unstructuredText: `ULTRAGENIC SAFETY INTAKE FORM | REPORT ID: UG-2026-0842
Received Date: 14-Nov-2026 | Source: Spontaneous Physician Report
Patient: Initials M.K. | Age: 54 Years | Sex: Female | Weight: 63 kg
Suspect Product: Crysvita (burosumab-twza) 30 mg SC every 4 weeks
Batch/Lot: B49201A | Therapy Start: 2026-09-01
Reported Event: Injection site erythema and mild arthralgia
Onset Date: 2026-11-10 | Seriousness: Non-Serious | Outcome: Recovering
Reporter: Dr. Elena Rostova, MD (Endocrinology), Boston, MA
Causality Assessment: Possibly Related per Reporter`,
    parsedExtraction: {
      rawReportId: 'UG-2026-0842',
      receivedDateRaw: '14-Nov-2026',
      patientTokens: { initials: 'M.K.', ageText: '54 Years', sexText: 'Female', weightKg: 63 },
      drugTokens: {
        brand: 'Crysvita',
        generic: 'burosumab-twza',
        dose: '30 mg',
        route: 'SC',
        frequency: 'every 4 weeks',
        lot: 'B49201A',
        startDate: '2026-09-01',
      },
      eventsExtracted: ['Injection site erythema', 'Mild arthralgia'],
      onsetDateRaw: '2026-11-10',
      seriousnessFlag: 'Non-Serious',
      outcomeRaw: 'Recovering',
    },
    standardizedJson: {
      schemaVersion: 'ICH-E2B-R3-Mapped-v2.4',
      caseMetadata: {
        safetyReportId: 'UG-2026-0842',
        receiptDateISO: '2026-11-14',
        reportType: 'SPONTANEOUS',
        validationStatus: 'PASSED',
      },
      patient: {
        initials: 'M.K.',
        ageYears: 54,
        sexCode: 'F',
        weightKg: 63,
      },
      suspectProducts: [
        {
          characterization: 'SUSPECT',
          productName: 'Crysvita',
          activeSubstance: 'burosumab-twza',
          dosageStructured: { value: 30, unit: 'mg', route: 'SUBCUTANEOUS', interval: 'Q4W' },
          batchNumber: 'B49201A',
          startDateISO: '2026-09-01',
        },
      ],
      reactions: [
        {
          term: 'Injection site erythema',
          onsetDateISO: '2026-11-10',
          seriousness: false,
          outcomeCode: 'RECOVERING',
          reporterCausality: 'POSSIBLE',
        },
        {
          term: 'Arthralgia',
          severity: 'MILD',
          onsetDateISO: '2026-11-10',
          seriousness: false,
          outcomeCode: 'RECOVERING',
          reporterCausality: 'POSSIBLE',
        },
      ],
    },
    mappingNotes: [
      'Normalized DD-MMM-YYYY dates into strict ISO-8601 strings (2026-11-14, 2026-11-10).',
      'Split compound event phrase into discrete structured reaction objects for MedDRA coding.',
      'Standardized route ("SC" -> "SUBCUTANEOUS") and frequency ("every 4 weeks" -> "Q4W").',
    ],
  },
  {
    id: 'ae-case-02',
    label: 'Clinical Follow-Up (Hospital Discharge)',
    sourceDocName: 'FollowUp_SAE_UG-2026-0915.pdf',
    unstructuredText: `FOLLOW-UP SAFETY NARRATIVE | REF: UG-2026-0915 (FU #1)
Receipt: 02/12/2026 | Country: United States | Study: UX-301-Phase3
Subject: ID #4412 | Age: 11 Yrs | Sex: Male
Investigational Drug: Mepsevii (vestronidase alfa) 4 mg/kg IV Q2W
Adverse Event: Infusion-related hypersensitivity reaction (urticaria, transient fever 38.4C)
Event Date: 2026-11-29 | Action Taken: Infusion paused, antihistamine administered
Seriousness Criteria: Medically Significant (Hospital observation < 24h)
Outcome: Resolved on 2026-11-30`,
    parsedExtraction: {
      rawReportId: 'UG-2026-0915',
      followUpSeq: 1,
      receiptDateRaw: '02/12/2026',
      studyCode: 'UX-301-Phase3',
      subjectId: '4412',
      ageText: '11 Yrs',
      sexText: 'Male',
      drugTokens: { name: 'Mepsevii', substance: 'vestronidase alfa', dose: '4 mg/kg', route: 'IV' },
      reactionNarrative: 'Infusion-related hypersensitivity reaction (urticaria, transient fever 38.4C)',
      seriousnessRaw: 'Medically Significant',
      outcomeRaw: 'Resolved on 2026-11-30',
    },
    standardizedJson: {
      schemaVersion: 'ICH-E2B-R3-Mapped-v2.4',
      caseMetadata: {
        safetyReportId: 'UG-2026-0915',
        followUpNumber: 1,
        receiptDateISO: '2026-12-02',
        reportType: 'CLINICAL_TRIAL',
        studyId: 'UX-301-Phase3',
        validationStatus: 'PASSED',
      },
      patient: {
        subjectIdentifier: '4412',
        ageYears: 11,
        ageGroup: 'PEDIATRIC',
        sexCode: 'M',
      },
      suspectProducts: [
        {
          characterization: 'SUSPECT',
          productName: 'Mepsevii',
          activeSubstance: 'vestronidase alfa',
          dosageStructured: { value: 4, unit: 'mg/kg', route: 'INTRAVENOUS', interval: 'Q2W' },
          actionTaken: 'DRUG_INTERRUPTED',
        },
      ],
      reactions: [
        {
          term: 'Infusion related reaction',
          subSymptoms: ['Urticaria', 'Pyrexia (38.4 C)'],
          onsetDateISO: '2026-11-29',
          resolutionDateISO: '2026-11-30',
          seriousness: true,
          seriousnessCriterion: 'OTHER_MEDICALLY_IMPORTANT_CONDITION',
          outcomeCode: 'RECOVERED_RESOLVED',
        },
      ],
    },
    mappingNotes: [
      'Derived pediatric ageGroup flag automatically from ageYears < 18.',
      'Extracted nested clinical symptoms ("urticaria", "transient fever 38.4C") into structured array.',
      'Mapped "Infusion paused" to standardized ICH actionTaken enum DRUG_INTERRUPTED.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ultra-intake',
    title: 'Ultra Intake',
    subtitle: 'Ultragenic Pharmacovigilance Data Pipeline',
    domain: 'Pharmacovigilance · Regulatory Tech',
    period: '2026 – Present',
    impactMetric: 'Automated PDF-to-JSON Safety Mapping',
    summary:
      'Enterprise data ingestion and transformation platform that extracts text from unstructured adverse event PDFs, normalizes entities via reusable TypeScript mappers, and outputs schema-validated JSON for case safety processing and health authority submissions.',
    highlights: [
      'Architected modular TypeScript mapper pipelines turning heterogeneous safety PDFs into standardized regulatory JSON schemas.',
      'Built deterministic field validation, date/unit normalization, and nested reaction mapping layers.',
      'Powered downstream React UI review workflows and analytics dashboards for pharmacovigilance specialists.',
    ],
    techStack: ['TypeScript', 'React.js', 'Node.js', 'NestJS', 'AWS S3 & Lambda', 'PostgreSQL'],
    hasLiveMapper: true,
    architectureFlow: [
      {
        step: '01',
        title: 'PDF & Source Ingestion',
        detail: 'Ingests multi-page CIOMS, clinical narratives, and intake forms into S3 buckets via event triggers.',
        layer: 'Ingestion',
      },
      {
        step: '02',
        title: 'Text Extraction & Tokenization',
        detail: 'Parses raw blocks, tables, and key-value sections into intermediate extraction tokens.',
        layer: 'Processing',
      },
      {
        step: '03',
        title: 'Reusable TypeScript Mappers',
        detail: 'Applies deterministic schema transforms, ISO date normalization, dosage parsing, and enum mapping.',
        layer: 'Orchestration',
      },
      {
        step: '04',
        title: 'Schema Validation & Persistence',
        detail: 'Validates payload integrity against safety submission contracts and persists audit-ready JSON.',
        layer: 'Storage',
      },
      {
        step: '05',
        title: 'Case Safety Review UI',
        detail: 'Surfaces side-by-side source evidence and mapped fields for downstream safety analyst sign-off.',
        layer: 'UI / API',
      },
    ],
  },
  {
    id: 'hrms-attendance',
    title: 'Enterprise Time & Attendance Engine',
    subtitle: 'Akrivia HCM Core Workforce Module',
    domain: 'Enterprise HRMS · Payroll Compliance',
    period: '2024 – 2026',
    impactMetric: 'Full Lifecycle Attendance & Payroll Sync',
    summary:
      'High-reliability attendance calculation engine handling configurable company policies, auto-shift assignment, biometric punch rounding, overtime slabs, regularization workflows, penalty deductions, and sandwich leave rules.',
    highlights: [
      'Engineered multi-rule evaluation pipelines processing daily biometric punches against dynamic shift rosters.',
      'Implemented configurable grace periods, punch rounding, late-coming penalties, sandwich rules, and overtime multipliers.',
      'Optimized Redis-cached policy lookups and MySQL batch aggregations for payroll cycle accuracy.',
    ],
    techStack: ['Angular', 'React.js', 'TypeScript', 'Node.js', 'Express.js', 'MySQL', 'Redis'],
    hasRuleSimulator: true,
    architectureFlow: [
      {
        step: '01',
        title: 'Biometric & Web Punch Capture',
        detail: 'Collects raw IN/OUT timestamps across geo-fenced web check-ins and hardware devices.',
        layer: 'Ingestion',
      },
      {
        step: '02',
        title: 'Auto-Shift & Policy Resolution',
        detail: 'Matches employee shift roster via Redis-cached policy templates and grace windows.',
        layer: 'Processing',
      },
      {
        step: '03',
        title: 'Rule Engine Calculation',
        detail: 'Applies punch rounding, overtime slabs, penalty thresholds, and holiday sandwich rules.',
        layer: 'Orchestration',
      },
      {
        step: '04',
        title: 'Regularization & Approval State',
        detail: 'Tracks manager exception approvals and locks finalized attendance snapshots in MySQL.',
        layer: 'Storage',
      },
      {
        step: '05',
        title: 'Payroll Compliance Export',
        detail: 'Feeds verified payable days, LOP, and overtime hours directly into payroll runs.',
        layer: 'UI / API',
      },
    ],
  },
  {
    id: 'sunira-ddms',
    title: 'SUNIRA DESIGN & DDMS',
    subtitle: 'E-Commerce Suite & Digital Document Management System',
    domain: 'E-Commerce · Cloud Document Storage',
    period: '2023 – 2024',
    impactMetric: 'Dual Enterprise Client Platforms',
    summary:
      'Two production client platforms built with Angular, Node.js, Express.js, and MongoDB—combining a full-featured e-commerce storefront & admin portal (SUNIRA DESIGN) with a secure multi-format Digital Document Management System (DDMS).',
    highlights: [
      'Built role-based access control (RBAC) governing document permissions, folder hierarchies, and admin operations.',
      'Implemented multi-format document upload, preview, metadata indexing, and secure cloud file storage.',
      'Designed responsive customer checkout flows, catalog management, and order tracking APIs for SUNIRA DESIGN.',
    ],
    techStack: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'AWS S3', 'JWT / RBAC'],
    architectureFlow: [
      {
        step: '01',
        title: 'Angular Role-Aware Portals',
        detail: 'Separate responsive interfaces for shoppers, document reviewers, and platform administrators.',
        layer: 'UI / API',
      },
      {
        step: '02',
        title: 'Express REST API & RBAC Guard',
        detail: 'JWT authentication paired with granular role-permission middleware on every route.',
        layer: 'Orchestration',
      },
      {
        step: '03',
        title: 'Multi-Format File Pipeline',
        detail: 'Validates MIME types, streams multi-format documents, and generates signed cloud URLs.',
        layer: 'Processing',
      },
      {
        step: '04',
        title: 'MongoDB & Cloud Object Storage',
        detail: 'Indexed product catalogs, order state, and document metadata linked to encrypted cloud blobs.',
        layer: 'Storage',
      },
    ],
  },
  {
    id: 'agentic-rag-workflow',
    title: 'Agentic AI & RAG Workflow Showcase',
    subtitle: 'LLM Automation, Semantic Retrieval & Tool-Calling Agents',
    domain: 'Generative & Agentic AI',
    period: '2025 – 2026',
    impactMetric: 'Autonomous Document Triage & Synthesis',
    summary:
      'Production-oriented Generative and Agentic AI architecture integrating OpenAI models, LangChain, and LangGraph-style multi-step orchestration for document Q&A, semantic RAG retrieval, and structured task automation.',
    highlights: [
      'Designed RAG pipelines with intelligent chunking, vector embeddings, hybrid metadata filtering, and grounded citations.',
      'Built structured prompt engineering and JSON-schema-enforced LLM extraction chains for reliable automation.',
      'Orchestrated stateful agentic workflows capable of planning, tool invocation, validation retries, and human-in-the-loop handoffs.',
    ],
    techStack: [
      'OpenAI API',
      'LangChain',
      'LangGraph',
      'Python',
      'TypeScript',
      'RAG Pipelines',
      'Prompt Engineering',
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Document Chunking & Indexing',
        detail: 'Splits enterprise docs into semantic chunks with metadata tags and vector embeddings.',
        layer: 'Ingestion',
      },
      {
        step: '02',
        title: 'Hybrid Semantic Retrieval',
        detail: 'Combines dense vector similarity with structured metadata filters to retrieve top-K context.',
        layer: 'Processing',
      },
      {
        step: '03',
        title: 'Agentic Planner & Tool Loop',
        detail: 'LangChain / LangGraph orchestrator selects tools, validates JSON outputs, and handles retries.',
        layer: 'Orchestration',
      },
      {
        step: '04',
        title: 'Guardrails & Grounded Output',
        detail: 'Enforces citation verification, schema checks, and structured response delivery.',
        layer: 'UI / API',
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Component architecture, state management & responsive UI',
    iconName: 'layout',
    accentColor: 'blue',
    skills: [
      { name: 'TypeScript', level: 'Core' },
      { name: 'React.js', level: 'Core' },
      { name: 'Angular', level: 'Core' },
      { name: 'Next.js', level: 'Proficient' },
      { name: 'Redux', level: 'Proficient' },
      { name: 'JavaScript (ES6+)', level: 'Core' },
      { name: 'HTML5 & CSS3', level: 'Core' },
      { name: 'Tailwind CSS', level: 'Core' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Scalable microservices, schemas & transformation pipelines',
    iconName: 'server',
    accentColor: 'emerald',
    skills: [
      { name: 'Node.js', level: 'Core' },
      { name: 'NestJS', level: 'Core' },
      { name: 'Express.js', level: 'Core' },
      { name: 'Python', level: 'Proficient' },
      { name: 'GraphQL', level: 'Proficient' },
      { name: 'RESTful API Design', level: 'Core' },
      { name: 'API Security & RBAC', level: 'Core' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational modeling, document stores & query optimization',
    iconName: 'database',
    accentColor: 'cyan',
    skills: [
      { name: 'PostgreSQL', level: 'Core' },
      { name: 'MongoDB', level: 'Core' },
      { name: 'MySQL', level: 'Core' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Serverless compute, containers & automated delivery',
    iconName: 'cloud',
    accentColor: 'indigo',
    skills: [
      { name: 'AWS Lambda', level: 'Core' },
      { name: 'AWS S3', level: 'Core' },
      { name: 'AWS EC2', level: 'Proficient' },
      { name: 'AWS IAM', level: 'Proficient' },
      { name: 'CodeCommit & CodePipeline', level: 'Proficient' },
      { name: 'Docker', level: 'Proficient' },
      { name: 'CI/CD Pipelines', level: 'Proficient' },
    ],
  },
  {
    id: 'messaging',
    title: 'Messaging, Caching & Architecture',
    subtitle: 'Event-driven scale, low-latency caching & resilience',
    iconName: 'activity',
    accentColor: 'blue',
    skills: [
      { name: 'Apache Kafka', level: 'Proficient' },
      { name: 'Redis', level: 'Core' },
      { name: 'Microservices Architecture', level: 'Core' },
      { name: 'Performance Optimization', level: 'Core' },
      { name: 'PDF-to-JSON Pipelines', level: 'Core' },
    ],
  },
  {
    id: 'ai',
    title: 'Generative & Agentic AI',
    subtitle: 'LLM orchestration, RAG systems & autonomous workflows',
    iconName: 'sparkles',
    accentColor: 'emerald',
    skills: [
      { name: 'OpenAI API', level: 'Core' },
      { name: 'LangChain', level: 'Core' },
      { name: 'LangGraph', level: 'Proficient' },
      { name: 'RAG Pipelines', level: 'Core' },
      { name: 'Prompt Engineering', level: 'Core' },
      { name: 'Agentic Task Automation', level: 'Core' },
    ],
  },
];

export const EDUCATION = {
  institution: 'Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh',
  shortName: 'AKTU, Uttar Pradesh',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  period: 'May 2019 – May 2023',
  cgpa: '8.1',
};

export const RESUME_PROJECTS = [
  {
    title: 'Ultra Intake (Ultragenic Pharmacovigilance Platform)',
    description:
      'Built ingestion pipelines that extract text from source documents (PDFs), parse them into structured JSON, and map them into standardized formats for adverse event case safety processing.',
  },
  {
    title: 'Time and Attendance Module (HRMS)',
    description:
      'Implemented advanced calculation engines handling shift management, attendance capture, penalty logic, regularizations, and sandwich rules.',
  },
  {
    title: 'SUNIRA DESIGN & DDMS',
    description:
      'Developed cloud-based file storage and e-commerce architectures featuring secure role-based access, product management, and multi-format document handling.',
  },
];

export const RESUME_TECHNICAL_SKILLS = [
  {
    label: 'Front-End',
    items: 'HTML, CSS, JavaScript, TypeScript, Angular, React.js, Redux, Next.js',
  },
  {
    label: 'Back-End',
    items: 'Node.js, Express.js, Nest.js, Python, GraphQL, RESTful API Design',
  },
  {
    label: 'Database',
    items: 'MongoDB, MySQL, PostgreSQL',
  },
  {
    label: 'Cloud & DevOps',
    items: 'AWS (Lambda, S3, EC2, IAM, CodeCommit, CodePipeline), Docker',
  },
  {
    label: 'Messaging & Caching',
    items: 'Apache Kafka, Redis',
  },
  {
    label: 'Architecture & Practices',
    items: 'Microservices Architecture, API Security, Performance Optimization',
  },
  {
    label: 'Generative & Agentic AI',
    items:
      'LLM Integration (OpenAI / LangChain), Prompt Engineering, RAG (Retrieval-Augmented Generation) Pipelines, Agentic Workflows for Task Automation',
  },
];
