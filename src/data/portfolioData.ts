import type { Capability, CaseStudy, GrowthStage, TechGroup } from '../types/portfolio';

export const PROFILE_META = {
  name: 'Adarsh Babu',
  brandMark: 'ADARSH // ENTERPRISE',
  roleTitle: 'Cloud & Site Reliability Engineer',
  subRoles: 'Automation · Operational Intelligence · Platform Engineering',
  organization: 'Tata Consultancy Services (TCS)',
  recordedRole: 'Cloud Computing Engineer',
  positioning: 'Cloud & Site Reliability Engineering',
  startDate: 'August 21, 2025',
  isCurrentRole: true,
  employmentPeriod: 'August 21, 2025 – Present',
  location: 'Hyderabad, India',
  resumeUrl: '/Adarsh_Babu_SRE_Resume.pdf',
  resumeFileName: 'Adarsh_Babu_SRE_Resume.pdf',
  productPortfolioUrl: 'https://portfolio.adarshvault.tech/',
  linkedinUrl: 'https://www.linkedin.com/in/adarsh-babu-konga-1931812a7',
  email: 'mailto:adarshkonga4@gmail.com',
  emailDisplay: 'adarshkonga4@gmail.com',
};

export const HERO_CONTENT = {
  label: 'ENTERPRISE ENGINEERING / PROFESSIONAL JOURNEY',
  headlineLine1: 'Beyond Building Projects.',
  headlineLine2: 'Engineering Real Systems.',
  supportingStatement:
    'Production engineering. Platform thinking. Operational intelligence. Technical ownership.',
  philosophy: 'Understand the System. Challenge the Complexity. Engineer the Solution.',
};

export const OVERVIEW_PARAGRAPHS = [
  'My professional journey extends beyond day-to-day production operations.',
  'Working in enterprise engineering environments, I identify recurring operational challenges and contribute practical automation, monitoring and reliability improvements alongside my regular responsibilities.',
  'From Python-based reporting automation and cloud workflow monitoring to custom systems integration, intelligent job monitoring and proactive SLA intelligence, my focus is on understanding how systems operate and engineering solutions that make them more observable, efficient and reliable.',
  'Working within restricted enterprise environments has strengthened my ability to investigate complex systems, work with available resources, understand technical dependencies and respect security boundaries.',
];

export const REGULAR_RESPONSIBILITIES = [
  'Production incident and service-request handling across live enterprise workflows.',
  'Monitoring enterprise applications, scheduled jobs, and data processing pipelines.',
  'Troubleshooting production issues and tracing root causes across system boundaries.',
  'Investigating workflow and batch job failures to restore operational continuity.',
  'Coordinating with cross-functional application and operations teams during escalations.',
  'Supporting day-to-day operational stability across dependent enterprise services.',
  'Managing incident updates, structured escalation, and resolution workflows.',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'historical-reporting-automation',
    number: '01',
    title: 'Historical Reporting Automation',
    category: 'Process Engineering / Python Automation',
    summary:
      'Replaced a repetitive multi-step GUI reporting workflow with a deterministic Python pipeline for historical retrieval, timestamp correlation, child-job pairing, and structured Excel output.',
    problemStatement:
      'A recurring operational reporting process relied on manual GUI navigation, historical report retrieval, timestamp extraction, child-job matching, and manual Excel preparation.',
    operationalChallenge:
      'Each reporting cycle required repeated manual traversal across multiple screens and careful alignment of parent/child execution boundaries—slowing delivery and introducing risk of manual pairing errors.',
    engineeringInvestigation:
      'Analyzed the historical report retrieval structure, mapped how beginning and ending child-job records relate by timestamp and job sequence, and identified deterministic rules for automated correlation.',
    engineeringApproach: [
      'Retrieve historical reporting data programmatically.',
      'Parse and normalize execution timestamps reliably.',
      'Match beginning and ending child-job records across execution windows.',
      'Generate the required structured Excel report automatically.',
      'Eliminate repetitive manual GUI steps while keeping output formatting consistent.',
    ],
    architectureStages: [
      {
        stage: 'Input / Source',
        label: 'Historical Job Records',
        detail: 'Programmatic retrieval of historical execution logs and timestamps',
      },
      {
        stage: 'Processing / Intelligence',
        label: 'Timestamp & Child Pairing',
        detail: 'Normalization and start/end child-job correlation logic in Python',
      },
      {
        stage: 'Validation',
        label: 'Boundary Checks',
        detail: 'Verifies paired records and handles incomplete or split runs cleanly',
      },
      {
        stage: 'Output',
        label: 'Structured Excel Report',
        detail: 'Formatted operational deliverable generated in minutes',
      },
    ],
    technicalDecisions: [
      'Separated raw data retrieval from parsing and Excel formatting so schema adjustments stay isolated.',
      'Built explicit timestamp normalization and boundary-matching rules rather than relying on fragile positional assumptions.',
      'Kept the script lightweight using standard Python tooling compatible with restricted enterprise workstations.',
    ],
    technologies: ['Python', 'Timestamp Parsing', 'Data Processing', 'Excel Automation'],
    outcomeAndScope: [
      'Estimated manual effort baseline prior to automation: approximately 3 hours per week.',
      'Automated reporting workflow—including retrieval and report generation—completed in under 5 minutes.',
    ],
    qualifierNote:
      'Note: The 3-hour weekly effort figure is an estimated operational baseline from earlier workflow observations, not an independently audited business metric.',
    lessonsLearned: [
      'Deterministic correlation rules turn brittle manual reporting tasks into repeatable, verifiable pipelines.',
      'Investing time upfront to verify edge cases in start/end job matching prevents silent reporting discrepancies.',
    ],
  },
  {
    id: 'enterprise-process-health-monitoring',
    number: '02',
    title: 'Enterprise Process Health Monitoring',
    category: 'Observability / Process Automation',
    summary:
      'Scheduled Python health-monitoring workflow aggregating multi-process operational statuses into structured JSON and actionable Microsoft Teams Adaptive Cards.',
    problemStatement:
      'Monitoring dozens of enterprise processes required repeated manual status checks across daily and monthly execution cycles.',
    operationalChallenge:
      'As the monitored process inventory grew from an initial 42 processes to roughly 73–81 processes (including monthly processes), manual inspection did not scale cleanly across shifts.',
    engineeringInvestigation:
      'Cataloged process check requirements, grouped daily versus monthly cadence patterns, and designed a unified JSON status schema suitable for automated summarization.',
    engineeringApproach: [
      'Execute scheduled Python status checks via Windows Task Scheduler.',
      'Aggregate process-health information across daily and monthly process inventories.',
      'Normalize status results into structured JSON payloads.',
      'Render concise, actionable Microsoft Teams Adaptive Cards for operational visibility.',
      'Surface summarized health views so anomalies stand out immediately.',
    ],
    architectureStages: [
      {
        stage: 'Input / Source',
        label: 'Task Scheduler & Endpoints',
        detail: 'Periodic Python execution polling configured process statuses',
      },
      {
        stage: 'Processing / Intelligence',
        label: 'Health Aggregation',
        detail: 'Evaluates process states and structures unified JSON summaries',
      },
      {
        stage: 'Monitoring / Decision',
        label: 'Cadence & Thresholding',
        detail: 'Distinguishes regular cycles and monthly processes for accurate status',
      },
      {
        stage: 'Notification / Output',
        label: 'Teams Adaptive Cards',
        detail: 'Structured operational summaries delivered directly to team channels',
      },
    ],
    technicalDecisions: [
      'Standardized an intermediate JSON representation before card generation to decouple monitoring logic from notification formatting.',
      'Used native Windows Task Scheduler and standard HTTP utilities to operate reliably within existing enterprise infrastructure.',
      'Designed concise Adaptive Cards to prioritize actionable anomalies over noisy raw dumps.',
    ],
    technologies: [
      'Python',
      'JSON',
      'Windows Task Scheduler',
      'Microsoft Teams Adaptive Cards',
      'HTTP Utilities',
    ],
    outcomeAndScope: [
      'Automated recurring process-status collection and team notification delivery.',
      'Scheduled execution cycle designed to complete within approximately 5 minutes.',
      'Monitoring coverage scaled beyond its initial 42-process scope to approximately 73–81 processes.',
    ],
    qualifierNote:
      'Note: Process counts reflect documented expansion across project iterations; no unverified percentage effort-reduction metric is claimed.',
    lessonsLearned: [
      'Separating data collection (JSON) from presentation (Adaptive Cards) makes expanding monitored inventories straightforward.',
      'Operational notifications are most effective when structured for quick triage rather than completeness at the expense of clarity.',
    ],
  },
  {
    id: 'cloud-workflow-intelligence',
    number: '03',
    title: 'Cloud Workflow Intelligence',
    category: 'Cloud Engineering / Databricks / Monitoring',
    summary:
      'REST API-driven Databricks workflow monitoring solution with local state persistence, failure detection, and selective success notifications built strictly with standard Python libraries.',
    problemStatement:
      'Tracking cloud data workflow runs and detecting failures across multiple Databricks jobs required repeated manual console inspection.',
    operationalChallenge:
      'Without automated state tracking, teams had to repeatedly poll UI screens to confirm critical workflow health or notice silent failures promptly—while operating inside a restricted enterprise environment.',
    engineeringInvestigation:
      'Examined the Databricks Jobs REST API response model, designed stateful delta comparison using local JSON files to prevent duplicate alerts, and mapped critical vs. standard workflow tiers.',
    engineeringApproach: [
      'Collect job-run states via the Databricks Jobs REST API using configured PAT authentication.',
      'Persist local monitoring state to track run transitions and avoid duplicate notifications.',
      'Detect workflow failures promptly and emit structured Microsoft Teams Adaptive Cards.',
      'Provide selective success notifications reserved for high-priority workflows.',
      'Include direct links to relevant workflow-run details for faster triage.',
    ],
    architectureStages: [
      {
        stage: 'Input / Source',
        label: 'Databricks Jobs REST API',
        detail: 'Authenticated polling via Personal Access Token and standard Python HTTP',
      },
      {
        stage: 'Processing / Intelligence',
        label: 'State Diff Engine',
        detail: 'Compares live run statuses against persisted local state files',
      },
      {
        stage: 'Monitoring / Decision',
        label: 'Tiered Alert Rules',
        detail: 'Triggers alerts on failures and selective completion notices for key jobs',
      },
      {
        stage: 'Notification / Output',
        label: 'Actionable Teams Alerts',
        detail: 'Adaptive Cards with run context and direct navigation to run details',
      },
    ],
    technicalDecisions: [
      'Relied exclusively on Python standard-library networking and JSON modules to eliminate third-party package approval friction in restricted environments.',
      'Used lightweight file-based state persistence so scheduled runs remain idempotent without external database dependencies.',
      'Restricted success notifications to selected critical workflows to prevent alert fatigue.',
    ],
    technologies: [
      'Python',
      'Databricks Jobs REST API',
      'PAT Authentication',
      'JSON',
      'File-Based State Management',
      'Windows Task Scheduler',
      'Teams Adaptive Cards',
    ],
    outcomeAndScope: [
      'Earlier project documentation records 59+ available workflows, 17 critical workflows, 8 selected success-notification workflows, and a 2-minute polling interval.',
      'Delivered deterministic failure visibility and direct run-detail access in Microsoft Teams.',
    ],
    qualifierNote:
      'Note: Workflow counts and polling cadence reflect historical project documentation figures; earlier manual-hour savings estimates are omitted unless independently validated.',
    lessonsLearned: [
      'State persistence is the difference between noisy polling scripts and trustworthy operational monitoring.',
      'Zero-dependency standard-library design accelerates deployment in tightly governed enterprise environments.',
    ],
  },
  {
    id: 'custom-systems-integration',
    number: '04',
    title: 'Custom Systems Integration',
    category: 'Systems Engineering / Custom Data Extraction',
    summary:
      'Investigated observable application interfaces and built a compliant Python extraction and transformation pipeline when conventional structured APIs were unavailable.',
    problemStatement:
      'The available enterprise job-monitoring interface did not expose all structured fields needed for automated operational monitoring, and additional integration APIs were not provisioned.',
    operationalChallenge:
      'Operational visibility was constrained to manual UI inspection because raw structured data could not be consumed directly through a standard REST endpoint.',
    engineeringInvestigation:
      'Within existing authorized application access, inspected observable client-server network interactions, HTTP request/response patterns, and serialized payload structures (including Protocol Buffers where applicable).',
    engineeringApproach: [
      'Analyze observable HTTP requests and response formats using browser network inspection.',
      'Inspect serialized payloads and decode Protocol Buffers structures where applicable.',
      'Implement targeted regex matching and custom Python parsing logic.',
      'Transform extracted fields into clean, normalized JSON structures for downstream monitoring.',
      'Operate strictly within existing application access using Python standard-library utilities.',
    ],
    architectureStages: [
      {
        stage: 'Input / Source',
        label: 'Authorized Interface Data',
        detail: 'Observable HTTP responses accessed within existing permitted session scope',
      },
      {
        stage: 'Processing / Intelligence',
        label: 'Payload & Protobuf Parsing',
        detail: 'Custom Python decoding, regex extraction, and structure normalization',
      },
      {
        stage: 'Transformation',
        label: 'Schema Mapping',
        detail: 'Converts raw decoded fields into clean, predictable JSON records',
      },
      {
        stage: 'Output',
        label: 'Reusable Data Feed',
        detail: 'Feeds downstream operational monitoring and filtering workflows',
      },
    ],
    technicalDecisions: [
      'Used Python urllib and standard-library parsing to keep the integration self-contained and auditable.',
      'Isolated payload decoding from downstream business logic so future interface updates only affect the parser layer.',
      'Enforced strict sanitization so no internal endpoints, proprietary schemas, or sensitive payloads are exposed outside the authorized environment.',
    ],
    technologies: [
      'Python',
      'HTTP',
      'urllib',
      'Browser Network Inspection',
      'Protocol Buffers Analysis',
      'Regex',
      'Custom Parsing',
      'JSON',
    ],
    outcomeAndScope: [
      'Enabled structured data extraction where off-the-shelf integration interfaces were absent, unlocking automated downstream job monitoring.',
      'Demonstrates methodical reverse-investigation of unfamiliar enterprise systems while respecting security and access boundaries.',
    ],
    qualifierNote:
      'Confidentiality boundary: Internal endpoints, proprietary payload layouts, and organizational schemas are intentionally omitted. All work operated strictly within authorized access.',
    lessonsLearned: [
      'Understanding underlying transport and serialization formats empowers engineers to build reliable integrations without waiting on ideal APIs.',
      'Clean abstraction boundaries around custom parsers make maintenance manageable if upstream payloads evolve.',
    ],
  },
  {
    id: 'intelligent-job-monitoring',
    number: '05',
    title: 'Intelligent Job Monitoring',
    category: 'SRE / Job Orchestration / Operational Intelligence',
    summary:
      'Built an application-aware Control-M monitoring and alerting layer atop the custom extraction pipeline to surface critical failures and selective daily completions.',
    problemStatement:
      'Large enterprise job inventories make it difficult to spot critical batch failures quickly and maintain visibility into key scheduled completions without constant manual console watching.',
    operationalChallenge:
      'Broad enterprise scheduling environments contain thousands of jobs across multiple applications; broadcasting every event would overwhelm teams, while manual checks risk delayed failure response.',
    engineeringInvestigation:
      'Integrated the custom extraction pipeline with application-oriented filtering rules, distinguishing broader critical-job coverage from selective daily completion tracking.',
    engineeringApproach: [
      'Execute periodic job-state monitoring layered onto the custom extraction pipeline.',
      'Filter extracted records by application scope and critical job inventories.',
      'Detect job failures promptly and dispatch structured failure notifications.',
      'Deliver selective daily success notifications for designated high-visibility jobs.',
      'Format operational alerts as Microsoft Teams Adaptive Cards via scheduled execution.',
    ],
    architectureStages: [
      {
        stage: 'Input / Source',
        label: 'Control-M Extraction Feed',
        detail: 'Periodic snapshots from the custom Python extraction pipeline',
      },
      {
        stage: 'Processing / Intelligence',
        label: 'Inventory & App Filtering',
        detail: 'Evaluates job states against critical and daily-tracked inventories',
      },
      {
        stage: 'Monitoring / Decision',
        label: 'Failure vs. Completion',
        detail: 'Routes failure alerts and selective daily success summaries distinctly',
      },
      {
        stage: 'Notification / Output',
        label: 'Teams Operational Cards',
        detail: 'Targeted notifications reducing noise across large batch schedules',
      },
    ],
    technicalDecisions: [
      'Applied explicit application-oriented filtering instead of blanket monitoring across the full environment.',
      'Separated failure alerting rules from selective daily success notifications to maintain high signal-to-noise ratio.',
      'Scheduled execution via Windows Task Scheduler for predictable cadence.',
    ],
    technologies: [
      'Python',
      'Control-M',
      'Custom Data Extraction',
      'Protocol Buffers Analysis',
      'Regex',
      'JSON',
      'Windows Task Scheduler',
      'Teams Adaptive Cards',
    ],
    outcomeAndScope: [
      'Earlier documentation records an environment with 8,000+ jobs, 79 critical jobs in the broader inventory, 36 selected daily success-notification jobs, and a 3-minute monitoring interval.',
      'Improved operational awareness for tracked critical and daily workflows without flooding team channels.',
    ],
    qualifierNote:
      'Note: Figures reflect historical project scope documentation and targeted inventories—the system did not independently notify on every job across the 8,000+ job environment.',
    lessonsLearned: [
      'Effective SRE alerting is built on deliberate inventory scoping and signal-to-noise discipline.',
      'Pairing custom integration pipelines with domain filtering creates practical operational intelligence.',
    ],
  },
  {
    id: 'proactive-sla-intelligence',
    number: '06',
    title: 'Proactive SLA Intelligence',
    category: 'Service Management / Incident Intelligence / Automation',
    summary:
      'Proactive incident SLA monitoring workflow comparing dashboard calculations against ServiceNow task-SLA schedules to flag approaching deadlines via Teams Adaptive Cards.',
    problemStatement:
      'Identifying active incidents approaching SLA deadlines required frequent manual dashboard checks and careful interpretation of different SLA calendar schedules.',
    operationalChallenge:
      'Dashboard SLA indicators could diverge from underlying ServiceNow task-SLA records depending on business-hour versus 24/7 calendar rules, making manual tracking error-prone under busy shift loads.',
    engineeringInvestigation:
      'Compared dashboard SLA computations against authoritative ServiceNow task-SLA records to map discrepancies between business-hour and 24/7 schedules, then built a structured incident-processing pipeline.',
    engineeringApproach: [
      'Retrieve structured incident reporting records for active queue evaluation.',
      'Process CSV/JSON incident data and calculate proximity to applicable SLA deadlines.',
      'Enrich alert payloads with priority, assignment context, and remaining SLA time.',
      'Dispatch actionable Microsoft Teams Adaptive Cards for incidents nearing thresholds.',
      'Send all-clear notifications when no incidents require immediate SLA attention.',
    ],
    architectureStages: [
      {
        stage: 'Input / Source',
        label: 'Incident & Task-SLA Data',
        detail: 'Structured ServiceNow incident and task-SLA reporting records',
      },
      {
        stage: 'Processing / Intelligence',
        label: 'Schedule Reconciliation',
        detail: 'Evaluates business-hour vs. 24/7 schedules and remaining SLA windows',
      },
      {
        stage: 'Monitoring / Decision',
        label: 'Threshold & All-Clear Logic',
        detail: 'Identifies approaching breaches or confirms clean queue status',
      },
      {
        stage: 'Notification / Output',
        label: 'Enriched Teams Cards',
        detail: 'Priority, assignment context, and time-remaining alerts or all-clear updates',
      },
    ],
    technicalDecisions: [
      'Reconciled SLA schedule logic directly against authoritative task-SLA definitions rather than trusting derived UI indicators blindly.',
      'Added explicit all-clear notifications so teams can distinguish "healthy queue" from "monitoring stopped."',
      'Excluded all incident IDs, individual names, group identifiers, and session mechanisms from public documentation.',
    ],
    technologies: [
      'Python',
      'ServiceNow',
      'Microsoft Edge Extension',
      'JavaScript',
      'CSV Processing',
      'JSON',
      'HTTP Utilities',
      'Microsoft Teams Adaptive Cards',
    ],
    outcomeAndScope: [
      'Replaced repetitive manual SLA queue scanning with structured, context-enriched proactive notifications.',
      'Earlier project documentation estimated approximately 30–60 minutes of daily manual review effort.',
    ],
    qualifierNote:
      'Note: The 30–60 minute daily effort figure is an estimate, not a verified saving. Confidential incident data, session handling, and internal identifiers are strictly omitted.',
    lessonsLearned: [
      'Validating data sources against authoritative backend records prevents subtle timing discrepancies in SLA tooling.',
      'Positive "all-clear" heartbeats build operational trust in automated alerting pipelines.',
    ],
  },
];

export const CAPABILITIES: Capability[] = [
  {
    number: '01',
    title: 'Systems Architecture',
    description:
      'Understanding end-to-end system dependencies, observable interfaces, data flows, and failure boundaries across enterprise environments.',
    iconKey: 'layers',
  },
  {
    number: '02',
    title: 'Platform Thinking',
    description:
      'Designing reusable automation patterns, decoupled JSON data pipelines, and repeatable monitoring workflows rather than one-off scripts.',
    iconKey: 'cpu',
  },
  {
    number: '03',
    title: 'Reliability Engineering',
    description:
      'Proactive monitoring, structured incident investigation, SLA schedule intelligence, failure detection, and high-signal alerting.',
    iconKey: 'shield',
  },
  {
    number: '04',
    title: 'Technical Ownership',
    description:
      'Identifying recurring operational bottlenecks alongside daily duties, investigating unknowns methodically, and delivering practical fixes.',
    iconKey: 'compass',
  },
  {
    number: '05',
    title: 'Engineering Strategy',
    description:
      'Prioritizing improvements that reduce repetitive toil, designing for restricted environments, and keeping parsers maintainable.',
    iconKey: 'git-branch',
  },
  {
    number: '06',
    title: 'Operational Impact',
    description:
      'Connecting engineering execution to clearer system visibility, faster triage paths, and more predictable day-to-day operations.',
    iconKey: 'activity',
  },
];

export const TECH_ECOSYSTEM: TechGroup[] = [
  {
    title: 'Programming & Automation',
    subtitle: 'Core scripting, data parsing, and report generation',
    items: ['Python', 'JavaScript', 'JSON', 'CSV Processing', 'Excel Automation'],
  },
  {
    title: 'Cloud & Data Platforms',
    subtitle: 'Cloud workflow telemetry and API-driven monitoring',
    items: ['Databricks', 'Databricks Jobs REST API', 'Cloud Workflow Monitoring'],
  },
  {
    title: 'Enterprise Operations',
    subtitle: 'Production scheduling, service management, and execution',
    items: ['Control-M', 'ServiceNow', 'Enterprise Production Operations', 'Windows Task Scheduler'],
  },
  {
    title: 'Observability & Notifications',
    subtitle: 'Actionable operational telemetry and alerting',
    items: [
      'Microsoft Teams Adaptive Cards',
      'Scheduled Monitoring',
      'Workflow Status Intelligence',
      'SLA Threshold Tracking',
    ],
  },
  {
    title: 'Systems Engineering',
    subtitle: 'Interface investigation and custom data pipelines',
    items: [
      'HTTP & urllib',
      'Regex & Custom Parsing',
      'Payload Analysis',
      'Protocol Buffers Analysis',
      'Microsoft Edge Extension',
    ],
  },
];

export const GROWTH_STAGES: GrowthStage[] = [
  {
    phase: 'STAGE 01 · FOUNDATION',
    title: 'Independent Development & Product Building',
    context: 'Academic & Personal Innovation (Portfolio 01)',
    description:
      'Started by building full-stack applications, AI-assisted experiments, and independent tools from scratch—developing strong fundamentals in software design, APIs, and shipping complete user-facing products.',
    highlights: [
      'End-to-end application architecture and UI engineering',
      'Independent product builds including SmartOps (personal AI-assisted SRE exploration)',
      'Rapid prototyping and iterative problem solving',
    ],
  },
  {
    phase: 'STAGE 02 · ENTERPRISE REALITY',
    title: 'Production Operations & Systems Investigation',
    context: 'Tata Consultancy Services (TCS) — Cloud Computing Engineer',
    description:
      'Stepped into live enterprise production operations where reliability, strict access boundaries, interdependent batch schedules, and multi-team incident workflows define everyday engineering.',
    highlights: [
      'Hands-on incident triage, service requests, and workflow failure recovery',
      'Working effectively within governed, restricted enterprise environments',
      'Understanding how upstream data delays and scheduler dependencies ripple downstream',
    ],
  },
  {
    phase: 'STAGE 03 · CURRENT TRAJECTORY',
    title: 'Automation, Operational Intelligence & SRE Mindset',
    context: 'Enterprise Contributions & Platform Growth',
    description:
      'Evolved from handling individual operational tasks to engineering reusable monitoring, custom extraction pipelines, and proactive SLA intelligence—bridging developer curiosity with SRE discipline.',
    highlights: [
      'Six targeted automation and observability initiatives alongside regular duties',
      'Clean separation between enterprise work and independent products like SmartOps',
      'Growing toward deeper Cloud, Platform Engineering, and Site Reliability roles',
    ],
  },
];
