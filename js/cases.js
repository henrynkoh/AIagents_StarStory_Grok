/** Built-in source cards for the series list.
 * Figures and sentences are the citations filed on 1 December 2026.
 * They are sample data for this desk, not a live page fetch.
 * Access date for every card: 1 December 2026 (Pacific).
 */

export const FILED = "1 December 2026 (Pacific)";
export const FILED_ZONE = "Pacific";

export const channels = [
  {
    id: "youtube",
    name: "YouTube",
    format: "16:9 film",
    length: "8 to 12 minutes",
    tone: "Spoken and direct",
    aspect: "16:9",
    lang: "en",
  },
  {
    id: "google-blog",
    name: "Google Blog",
    format: "English article",
    length: "1,200 to 1,600 words",
    tone: "Searchable and calm",
    aspect: "No frame",
    lang: "en",
  },
  {
    id: "naver-blog",
    name: "Naver Blog",
    format: "Korean search post",
    length: "1,000 to 1,500 words, or the Korean equivalent",
    tone: "Searchable, short paragraphs",
    aspect: "No frame",
    lang: "ko",
  },
  {
    id: "band",
    name: "Band",
    format: "Group post, then one question",
    length: "120 to 180 words",
    tone: "Conversational",
    aspect: "No frame",
    lang: "ko",
  },
  {
    id: "tistory",
    name: "Tistory",
    format: "Tagged essay",
    length: "1,200 to 1,800 words",
    tone: "Searchable, different opening from Google Blog",
    aspect: "No frame",
    lang: "ko",
  },
  {
    id: "facebook",
    name: "Facebook",
    format: "Caption, with a link to the long version",
    length: "80 to 150 words",
    tone: "Conversational",
    aspect: "No frame",
    lang: "en",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    format: "Broadcast text",
    length: "Under 500 characters",
    tone: "One result, one source, one step",
    aspect: "No frame",
    lang: "en",
  },
  {
    id: "threads",
    name: "Threads",
    format: "One post plus up to three replies",
    length: "Each post under 500 characters",
    tone: "Conversational",
    aspect: "No frame",
    lang: "en",
  },
  {
    id: "instagram",
    name: "Instagram",
    format: "Carousel, optional reel",
    length: "6 to 8 slides. Reel 30 to 45 seconds",
    tone: "Same sentences as the fact sheet",
    aspect: "4:5 carousel, 9:16 reel",
    lang: "en",
  },
];

const filed = FILED;

export const cases = [
  {
    id: "capchase",
    index: "01",
    company: "Capchase",
    title: "Internal swarm and Mila, the deal-desk agent",
    sector: "Fintech, vendor financing and internal operations",
    country: "United States (Mila announcement dateline New York)",
    swarmFit: "high",
    swarmNote:
      "High swarm fit for the internal swarm: many agents, and non-engineers as users. Mila, as described, is one agent on one desk.",
    confidence: "medium",
    confidenceNote:
      "Medium. The task counts are the tool vendor's case study. The Mila percentages are Capchase's release. Neither is an audit.",
    problem:
      "Vendor financing and internal operations were still laptop work. The episode teaches one back-office workflow moved into named jobs, with a human still on the exception.",
    jobs:
      "The internal swarm is many agents, used by people who are not engineers. A separate agent, Mila, runs the vendor-financing deal desk. A person stays on the exception. The case study's counts of users, agents, workflows, and tasks are results, each with its source sentence. They are not a second swarm.",
    tools:
      "Mila is the named deal-desk agent. The internal swarm is described in the agent-swarm.dev case study. These two pages do not file a longer product list.",
    copy:
      "Pick one back-office workflow. Split it into named jobs a person can point at. Keep a person on the exception path before anything is treated as finished.",
    risks:
      "The weekly task counts come from the tool vendor's case study, not an audit. The Mila percentages come from Capchase's own release. Do not merge Mila into the internal swarm as if they were one system.",
    sources: [
      {
        id: "capchase-swarm",
        title: "agent-swarm.dev case study: Capchase",
        url: "https://www.agent-swarm.dev/case-studies/capchase",
        published: "3 August 2026, figures updated 2 November 2026",
        accessDate: filed,
        sentence:
          "The vendor case study says the internal swarm reached 70+ users, 28 agents, 25 workflows, and 10k+ tasks a week, up from about 15 tasks a week at the start and about 7,000 by week six.",
      },
      {
        id: "capchase-mila",
        title: "Capchase launches Mila, Business Wire",
        url: "https://www.businesswire.com/news/home/20261014404467/en/Capchase-Launches-Mila-an-AI-Agent-That-Runs-a-Vendor-Financing-Deal-Desk-247",
        published: "14 October 2026",
        accessDate: filed,
        sentence:
          "Capchase's own release says Mila, a deal-desk agent, has handled more than 75% of financing actions on the deal desk since the beta, and that underwriting already decisions more than 90% of financing applications in under a minute.",
      },
    ],
    results: [
      { id: "capchase-users", figure: "70+ users", kind: "result", sourceId: "capchase-swarm" },
      { id: "capchase-agents", figure: "28 agents", kind: "result", sourceId: "capchase-swarm" },
      { id: "capchase-flows", figure: "25 workflows", kind: "result", sourceId: "capchase-swarm" },
      { id: "capchase-tasks", figure: "10k+ tasks a week", kind: "result", sourceId: "capchase-swarm" },
      { id: "capchase-start", figure: "about 15 tasks a week at the start", kind: "result", sourceId: "capchase-swarm" },
      { id: "capchase-week6", figure: "about 7,000 tasks by week six", kind: "result", sourceId: "capchase-swarm" },
      { id: "capchase-75", figure: "more than 75% of financing actions on the deal desk since the beta", kind: "result", sourceId: "capchase-mila" },
      { id: "capchase-90", figure: "more than 90% of financing applications decided in under a minute", kind: "result", sourceId: "capchase-mila" },
    ],
    critique: [
      { id: "capchase-c1", point: "The task counts are the tool vendor's case study, not an audit." },
      { id: "capchase-c2", point: "Mila is one deal-desk agent. Do not fold that desk into the internal swarm as if it were the same system." },
      { id: "capchase-c3", point: "The Mila percentages are Capchase's own release. Say who published them." },
    ],
  },
  {
    id: "healthpath",
    index: "02",
    company: "Healthpath",
    title: "Customer mail, five specialist agents",
    sector: "Health, direct-to-consumer",
    country: "United Kingdom (figures in pounds; the builder writes up Healthpath)",
    swarmFit: "high",
    swarmNote:
      "High swarm fit. The page names five jobs: orchestrator, knowledge, customer context, compliance, and synthesis. Drafts go back to a person before sending.",
    confidence: "medium",
    confidenceNote: "Medium. The page is the implementer's portfolio.",
    problem:
      "Customer mail at a direct-to-consumer health company. A person still has to review a draft before it is sent. The page's timings and the projected hiring figure stay in the results, with the implementer's sentence.",
    jobs:
      "Five specialist jobs are named: orchestrator, knowledge, customer context, compliance, and synthesis. Drafts go back to HubSpot for a person to review before sending.",
    tools:
      "HubSpot is named as the place drafts return for a person to review. The write-up is Elemra's portfolio page.",
    copy:
      "Name the specialist jobs the way this page does. Send every draft back to the system a person already reviews. Do not send customer mail before that review.",
    risks:
      "This is the implementer's portfolio page, not the company's own filing. The hiring figure is projected. The human review before send is part of the pattern, not a footnote.",
    sources: [
      {
        id: "healthpath-elemra",
        title: "Elemra on Healthpath",
        url: "https://www.elemra.com/work/healthpath",
        published: "Not dated in the series list",
        accessDate: filed,
        sentence:
          "The implementer says five specialist agents draft replies for about 90% of customer queries in under 4 minutes, against a previous 6+ hours for standard queries and 1 to 2 days for complex ones, and that the build avoided a projected £80k of hiring. Drafts go back to HubSpot for a person to review before sending.",
      },
    ],
    results: [
      { id: "healthpath-90", figure: "about 90% of customer queries drafted", kind: "result", sourceId: "healthpath-elemra" },
      { id: "healthpath-4", figure: "drafts in under 4 minutes", kind: "result", sourceId: "healthpath-elemra" },
      { id: "healthpath-6", figure: "previous 6+ hours for standard queries", kind: "result", sourceId: "healthpath-elemra" },
      { id: "healthpath-days", figure: "1 to 2 days for complex queries before", kind: "result", sourceId: "healthpath-elemra" },
      { id: "healthpath-80k", figure: "a projected £80k of hiring avoided", kind: "estimate", sourceId: "healthpath-elemra", note: "Projected. Keep it labeled as an estimate." },
    ],
    critique: [
      { id: "healthpath-c1", point: "The page is the implementer's portfolio, not Healthpath's own filing." },
      { id: "healthpath-c2", point: "The hiring figure is projected. It stays an estimate." },
      { id: "healthpath-c3", point: "The pattern to copy is the human review before send, not the speed claim on its own." },
    ],
  },
  {
    id: "minimal",
    index: "03",
    company: "Minimal",
    title: "Ecommerce support, three job types",
    sector: "Ecommerce customer support",
    country: "Not stated. The page says Dutch ecommerce clients and a plan to expand in Europe.",
    swarmFit: "high",
    swarmNote:
      "High swarm fit. Three job types are described: a planner, research agents, and a tool-calling agent that can act on orders.",
    confidence: "medium",
    confidenceNote: "Medium. The platform vendor is hosting the startup's account.",
    problem:
      "Ecommerce support tickets. The write-up separates planning, research, and a tool-calling step that can act on an order. One line on the page is an expectation for this year, not a measured result.",
    jobs:
      "Three job types: a planner, research agents, and a tool-calling agent that can act on orders.",
    tools:
      "The publisher of the write-up is LangChain. The article URL names LangGraph and LangSmith. No other tool is filed on this card.",
    copy:
      "Split support into a planner, a research step, and a tool-calling step that can act on an order. If you mention the autonomy line, say it is an expectation in the article, not a measured result.",
    risks:
      "The autonomy line is an expectation in that article, not a measured result. The account sits on the platform vendor's site. Do not turn the expectation into a result in a shorter cut.",
    sources: [
      {
        id: "minimal-langchain",
        title: "LangChain on Minimal's multi-agent support system",
        url: "https://www.langchain.com/blog/how-minimal-built-a-multi-agent-customer-support-system-with-langgraph-langsmith",
        published: "20 January 2025",
        accessDate: filed,
        sentence:
          "LangChain's write-up of Minimal says the agents deliver 80%+ efficiency gains, and that Minimal expects 90% of support tickets to be handled autonomously this year, with 10% escalated. The 90% is an expectation in that article, not a measured result.",
      },
    ],
    results: [
      { id: "minimal-80", figure: "80%+ efficiency gains", kind: "result", sourceId: "minimal-langchain" },
      { id: "minimal-90", figure: "expects 90% of support tickets handled autonomously this year", kind: "forecast", sourceId: "minimal-langchain", note: "An expectation in the article, not a measured result." },
      { id: "minimal-10", figure: "10% escalated, inside that expectation", kind: "forecast", sourceId: "minimal-langchain", note: "Part of the same expectation, not a separate measured result." },
    ],
    critique: [
      { id: "minimal-c1", point: "The 90% line is an expectation in the article, not a measured result. The 10% escalation sits inside that expectation." },
      { id: "minimal-c2", point: "The account is hosted by the platform vendor." },
      { id: "minimal-c3", point: "Do not treat the efficiency claim as an audited operations number." },
    ],
  },
  {
    id: "saastr",
    index: "04",
    company: "SaaStr",
    title: "Five sales agents, with weekly human oversight",
    sector: "Media and events",
    country: "United States",
    swarmFit: "high",
    swarmNote:
      "High swarm fit. Five named jobs: cold outbound, lapsed customers, nurture, inbound, and ghosted leads.",
    confidence: "medium",
    confidenceNote:
      "Medium. First-person operator account, not an audit. The oversight caveat is part of the story.",
    problem:
      "Outbound and inbound sales for a media and events business. The operator's account names five jobs, and it says the work still takes a weekly block of human oversight. Performance drops when that time drops.",
    jobs:
      "Five named jobs: cold outbound, lapsed customers, nurture, inbound, and ghosted leads. A person still spends a weekly block of oversight. The hours are a result line, with the operator's sentence.",
    tools:
      "Artisan, Qualified, and Salesforce Agentforce, named in Jason Lemkin's account.",
    copy:
      "Give each sales motion its own named job. Keep the weekly human oversight the operator says the system needs. If that time drops, his account says performance drops. Do not cut that sentence to make the result look cleaner.",
    risks:
      "This is a first-person operator account, not an audit. The oversight line is part of the result. A short cut that keeps the closed-revenue line and drops the oversight line changes the story.",
    sources: [
      {
        id: "saastr-lemkin",
        title: "SaaStr, Jason Lemkin, on six months of AI SDRs",
        url: "https://www.saastr.com/6-months-of-ai-sdrs-whats-worked-how-they-brought-in-1m-in-90-days-and-the-real-data-everyones-asking-for/",
        published: "Not dated in the series list",
        accessDate: filed,
        sentence:
          "Jason Lemkin's account says five specialized agents sent 19,847 outbound messages in six months, at a 6.7% response rate, and that the inbound agent closed over $1M in 90 days. He also writes that the agents take 15 to 20 hours a week of human oversight and that performance drops when that time drops.",
      },
    ],
    results: [
      { id: "saastr-messages", figure: "19,847 outbound messages in six months", kind: "result", sourceId: "saastr-lemkin" },
      { id: "saastr-rate", figure: "6.7% response rate", kind: "result", sourceId: "saastr-lemkin" },
      { id: "saastr-1m", figure: "inbound agent closed over $1M in 90 days", kind: "result", sourceId: "saastr-lemkin" },
      { id: "saastr-hours", figure: "15 to 20 hours a week of human oversight", kind: "result", sourceId: "saastr-lemkin", note: "Part of the result. Performance drops when that time drops." },
    ],
    critique: [
      { id: "saastr-c1", point: "This is a first-person operator account, not an audit." },
      { id: "saastr-c2", point: "The weekly oversight is part of the result. Performance drops when that time drops. Do not cut the caveat." },
      { id: "saastr-c3", point: "The closed-revenue line is the operator's account of the inbound agent. Say so." },
    ],
  },
  {
    id: "tuio",
    index: "05",
    company: "Tuio",
    title: "Voice agents by insurance line",
    sector: "Insurance",
    country: "Spain (Madrid)",
    swarmFit: "medium",
    swarmNote:
      "Medium swarm fit. Separate voice agents by insurance line, with routing and handoff to people. The page does not show a full back office of agents.",
    confidence: "medium",
    confidenceNote: "Medium. Vendor blog.",
    problem:
      "Inbound calls at an insurer, split by product line. Two wordings of the outcome appear on the page. They are not the same claim, and a script has to quote both.",
    jobs:
      "Separate voice agents by insurance line, with routing and a handoff to people. The page does not describe a full back office.",
    tools:
      "The vendor page is Rauda. No other product is named in the filed sentences.",
    copy:
      "Split voice agents by product line and keep a handoff to a person. Quote both outcome wordings. Do not collapse them into one percent.",
    risks:
      "More than 40% of inbound use cases, and the quoted line that the agents solve half our calls, are not the same wording. Do not collapse them. The write-up is the vendor's blog.",
    sources: [
      {
        id: "tuio-rauda",
        title: "Rauda on Tuio",
        url: "https://www.rauda.ai/blog-posts/ai-agents-meets-insurance-how-tuio-transform-customer-support",
        published: "17 September 2025",
        accessDate: filed,
        sentence:
          "Rauda's write-up says more than 40% of inbound use cases were fully automated within weeks, and that CSAT rose 30%. A quoted line from Javier González says the agents solve half our calls. Those two wordings are not the same.",
      },
    ],
    results: [
      { id: "tuio-40", figure: "more than 40% of inbound use cases fully automated within weeks", kind: "result", sourceId: "tuio-rauda" },
      { id: "tuio-csat", figure: "CSAT rose 30%", kind: "result", sourceId: "tuio-rauda" },
      { id: "tuio-half", figure: "quoted line: the agents solve half our calls", kind: "result", sourceId: "tuio-rauda", note: "Javier González. Do not rewrite this quote as a percent." },
    ],
    critique: [
      { id: "tuio-c1", point: "More than 40% and the quote about half the calls are not the same claim. Do not collapse them." },
      { id: "tuio-c2", point: "The write-up is the vendor's blog." },
      { id: "tuio-c3", point: "The page does not show a full back office of agents. Do not widen it." },
    ],
  },
  {
    id: "careguide",
    index: "06",
    company: "CareGuide",
    title: "Role-based agents for patient advocacy",
    sector: "Healthcare cost advocacy",
    country: "United States (Dallas, Texas, on the page)",
    swarmFit: "medium",
    swarmNote:
      "Medium swarm fit. The client describes multiple agents in different roles, matching how the human team had been split. The role list is thinner than Healthpath's.",
    confidence: "medium",
    confidenceNote: "Medium. Vendor page, with a named client quote.",
    problem:
      "Patient interactions in a healthcare cost-advocacy team. The client describes agents taking roles the human team already had. The doubled figure on the page is patient savings, not company revenue.",
    jobs:
      "Multiple agents in different roles, matching how the human team had been split. The role list on the page is thinner than Healthpath's. Unstated roles stay unstated.",
    tools:
      "The vendor page is ConnexAI. No other product is named in the filed sentences.",
    copy:
      "Match agents to roles the human team already had. Say the doubled figure is patient savings, not company revenue. Do not invent the roles the page does not list.",
    risks:
      "Vendor page. The doubled figure is patient savings, not CareGuide revenue. Missed interactions and the data-capture line are separate claims. The role list is thin.",
    sources: [
      {
        id: "careguide-connex",
        title: "ConnexAI on CareGuide",
        url: "https://connex.ai/us/clients-hub/careguide",
        published: "Not dated in the series list",
        accessDate: filed,
        sentence:
          "ConnexAI's page quotes the client that patient savings in the first 10 months of 2025 were almost double all of 2024. The page also says missed patient interactions fell to zero, and that captured interaction data rose about 10 to 12%. The doubled figure is patient savings, not CareGuide revenue.",
      },
    ],
    results: [
      { id: "careguide-double", figure: "patient savings in the first 10 months of 2025 were almost double all of 2024", kind: "result", sourceId: "careguide-connex", note: "Patient savings, not CareGuide revenue." },
      { id: "careguide-zero", figure: "missed patient interactions fell to zero", kind: "result", sourceId: "careguide-connex" },
      { id: "careguide-data", figure: "captured interaction data rose about 10 to 12%", kind: "result", sourceId: "careguide-connex" },
    ],
    critique: [
      { id: "careguide-c1", point: "The doubled figure is patient savings, not CareGuide revenue." },
      { id: "careguide-c2", point: "The role list is thinner than Healthpath's. Do not invent the missing roles." },
      { id: "careguide-c3", point: "The page is the vendor's, with a named client quote." },
    ],
  },
  {
    id: "nubank",
    index: "07",
    company: "Nubank",
    title: "ETL migration with Devin",
    sector: "Banking, data platform engineering",
    country: "Brazil (customers also in Mexico and Colombia; the page says the largest fintech bank in Latin America)",
    swarmFit: "medium",
    swarmNote:
      "Medium swarm fit. Many agents, one repeated job, with engineers reviewing the change. The page calls this an army of Devins.",
    confidence: "medium",
    confidenceNote:
      "Medium. Vendor page, and the multipliers are not a single number. Use the page's own range in the results. Do not pick a single multiplier.",
    problem:
      "An ETL monolith had to move. The page describes parallel coding agents on that repetitive migration, with engineers reviewing the changes. The page states more than one multiplier. The script uses the page's range and does not pick a winner.",
    jobs:
      "Parallel coding agents did a repetitive migration. The page calls this an army of Devins. Engineers review the changes. Many agents, one repeated job.",
    tools:
      "Devin, on the Cognition customer page. A Nubank senior product manager is quoted on that page.",
    copy:
      "Use parallel agents on one repetitive migration and have engineers review the changes. Quote the page's own range for the speedup. Do not pick a single multiplier from the header or the overview.",
    risks:
      "Vendor page. The header, the overview, and the results line do not state one multiplier. The engineer count and the month count are the expectation before the work, not a measured finish by themselves. Cost savings are scoped to the work delegated to Devin.",
    sources: [
      {
        id: "nubank-devin",
        title: "Devin customer story: Nubank",
        url: "https://devin.ai/customers/nubank",
        published: "Not dated in the series list",
        accessDate: filed,
        sentence:
          "Cognition's customer page says an ETL monolith of over 6 million lines, about 100,000 data-class moves, was expected to take more than 1,000 engineers about 18 months. The same page reports an 8x efficiency figure in the header, a 12x engineering-hours figure in the overview, and an 8-12x faster migration in the results, plus over 20x cost savings on the scope delegated to Devin.",
      },
    ],
    results: [
      { id: "nubank-lines", figure: "ETL monolith of over 6 million lines", kind: "result", sourceId: "nubank-devin" },
      { id: "nubank-moves", figure: "about 100,000 data-class moves", kind: "result", sourceId: "nubank-devin" },
      { id: "nubank-expect", figure: "expected to take more than 1,000 engineers about 18 months", kind: "forecast", sourceId: "nubank-devin", note: "The page's before-expectation, not a measured finish." },
      { id: "nubank-range", figure: "8-12x faster migration", kind: "result", sourceId: "nubank-devin", note: "Use this range. Do not pick a single multiplier." },
      { id: "nubank-8x", figure: "8x efficiency figure in the header", kind: "result", sourceId: "nubank-devin", note: "Do not use this alone. The page also states other multipliers." },
      { id: "nubank-12x", figure: "12x engineering-hours figure in the overview", kind: "result", sourceId: "nubank-devin", note: "Do not use this alone. The page also states other multipliers." },
      { id: "nubank-20x", figure: "over 20x cost savings on the scope delegated to Devin", kind: "result", sourceId: "nubank-devin" },
    ],
    critique: [
      { id: "nubank-c1", point: "The page states 8x, 12x, and 8-12x. Use the range. Do not pick a single multiplier." },
      { id: "nubank-c2", point: "The engineer count and the 18 months are the expectation before the work, not the measured finish by itself." },
      { id: "nubank-c3", point: "Vendor page. Engineers still review the changes. Keep that in the cut." },
    ],
  },
  {
    id: "hunter-douglas",
    index: "08",
    company: "Hunter Douglas",
    title: "Localized support agents",
    sector: "Retail, window coverings",
    country: "Netherlands-based group. The Decagon page says brands in 11 countries.",
    swarmFit: "medium",
    swarmNote:
      "Medium swarm fit. Separate agents per market, with local names and tone, doing support that also touches the sale.",
    confidence: "medium",
    confidenceNote:
      "Medium. Vendor case study. Treat the revenue line as claimed. Treat the order-value gap as a comparison of two customer groups.",
    problem:
      "Support that also touches the sale, across markets. The page describes separate agents per market. The order-value line compares two groups of customers. It is not a test that isolates the agent.",
    jobs:
      "Separate agents per market, with local names and tone, doing support that also touches the sale.",
    tools:
      "Decagon, the vendor case study. No other product is named in the filed sentences.",
    copy:
      "If you run support in more than one market, keep a separate agent per market and say so. On camera, call the order-value gap a comparison of two customer groups. Treat the revenue line as the vendor's claim.",
    risks:
      "Vendor case study. The revenue line is claimed. The order-value gap is a comparison of two customer groups, not a test that isolates the agent. Say that in the cut.",
    sources: [
      {
        id: "hunter-decagon",
        title: "Decagon on Hunter Douglas",
        url: "https://decagon.ai/case-studies/hunter-douglas",
        published: "Not dated in the series list",
        accessDate: filed,
        sentence:
          "Decagon's case study says more than $1 million in revenue came from conversations fully handled by AI, that customers who interacted with an agent showed an average order value 85% higher than customers who did not, and that agents deflect about 40% of inbound volume. The page describes a Netherlands-based group, with brands in 11 countries. The order-value gap is a comparison of two customer groups, not a test that isolates the agent.",
      },
    ],
    results: [
      { id: "hunter-rev", figure: "more than $1 million in revenue from conversations fully handled by AI", kind: "result", sourceId: "hunter-decagon", note: "Treat as claimed by the vendor case study." },
      { id: "hunter-aov", figure: "average order value 85% higher for customers who interacted with an agent than for customers who did not", kind: "result", sourceId: "hunter-decagon", note: "A comparison of two customer groups, not a test that isolates the agent." },
      { id: "hunter-40", figure: "agents deflect about 40% of inbound volume", kind: "result", sourceId: "hunter-decagon" },
    ],
    critique: [
      { id: "hunter-c1", point: "Treat the revenue line as claimed by the vendor case study." },
      { id: "hunter-c2", point: "The order-value gap compares two customer groups. It is not a test that isolates the agent. Say that on camera." },
      { id: "hunter-c3", point: "Do not turn a comparison of two groups into a causal claim in a shorter cut." },
    ],
  },
  {
    id: "cotopaxi",
    index: "09",
    company: "Cotopaxi",
    title: "Support outcome quoted in a vendor release",
    sector: "Outdoor retail",
    country: "United States",
    swarmFit: "low",
    swarmNote:
      "Low swarm fit until a second source describes the jobs. The vendor calls the product multi-agent. The quote itself does not describe agent jobs.",
    confidence: "medium",
    confidenceNote: "Medium. One quote inside a vendor release.",
    problem:
      "Repetitive customer questions across chat, email, and other channels. A named operator states an outcome. The jobs behind that outcome are unstated in the quote.",
    jobs:
      "Unstated in the quote. The vendor calls the product multi-agent. This card does not invent the jobs. Usable as an outcome episode only if the script says the jobs are unstated.",
    tools:
      "Forethought. The vendor calls the product multi-agent. That wording is the vendor's, and it is not a job list.",
    copy:
      "You can copy the habit of quoting a named operator and labeling what is missing. Do not invent agent jobs. Wait for a second source before you teach a swarm design from this case.",
    risks:
      "One quote inside a vendor release. Low swarm fit until a second source describes the jobs. A script that fills in the jobs is inventing them.",
    sources: [
      {
        id: "cotopaxi-forethought",
        title: "Forethought funding release, Business Wire, quoting Cotopaxi",
        url: "https://www.businesswire.com/news/home/20250513210776/en/Forethought-Pioneers-First-Multi-Agent-Omnichannel-AI-for-Customer-Experience-Raises-Strategic-Round-to-Scale-Breakthrough-Innovation",
        published: "13 May 2025",
        accessDate: filed,
        sentence:
          "In Forethought's funding release, Bron Rasmussen, CX operations coordinator at Cotopaxi, is quoted: 168% ROI and over 2,000 hours of agent time saved, by automating repetitive questions across chat, email, and other channels.",
      },
    ],
    results: [
      { id: "cotopaxi-roi", figure: "168% ROI", kind: "result", sourceId: "cotopaxi-forethought", note: "Quoted by Bron Rasmussen inside a vendor release." },
      { id: "cotopaxi-hours", figure: "over 2,000 hours of agent time saved", kind: "result", sourceId: "cotopaxi-forethought", note: "Same quote. Jobs are unstated." },
    ],
    critique: [
      { id: "cotopaxi-c1", point: "Low swarm fit until a second source describes the jobs." },
      { id: "cotopaxi-c2", point: "One quote inside a vendor release. The quote does not describe agent jobs." },
      { id: "cotopaxi-c3", point: "Use this as an outcome episode only if the script says the jobs are unstated." },
    ],
  },
  {
    id: "klarna",
    index: "10",
    company: "Klarna",
    title: "One assistant on customer-service chats",
    sector: "Payments and shopping",
    country: "Founded in Sweden, operating globally. The first-month release is datelined New York.",
    swarmFit: "low",
    swarmNote:
      "Low swarm fit. One assistant, not a swarm. Do not narrate it as a swarm. The assistant does refunds, returns, payments, and cancellations.",
    confidence: "high",
    confidenceNote:
      "High for the company said this. The filing's own label says the later cost-savings figure is an estimate. Keep the release lines and the filing lines separate.",
    problem:
      "Customer-service chats: refunds, returns, payments, and cancellations. The public record here is one assistant. Two company sources, a year apart, give different figures. They stay on separate lines.",
    jobs:
      "One assistant handles refunds, returns, payments, and cancellations. It is one assistant, not a swarm. Do not split it into named agents the sources do not describe.",
    tools:
      "Klarna's own assistant, in Klarna's release. OpenAI's write-up repeats the first-month figures and does not add a new figure on this card. No swarm tool is named.",
    copy:
      "Hand the support jobs the release names to one assistant, and keep a person for what the assistant does not close. Keep the first-month lines and the later filing lines separate. Do not call this a swarm.",
    risks:
      "Low swarm fit. The profit figure in the release is an estimate. The later cost-savings figure in the filing is an estimate, from the errand-volume window the filing names. Satisfaction on par with human agents is the filing's wording, not a new score. Keep each source on its own line.",
    sources: [
      {
        id: "klarna-press",
        title: "Klarna press, first month of the AI assistant",
        url: "https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/",
        published: "27 February 2024",
        accessDate: filed,
        sentence:
          "Klarna's 27 February 2024 release says that in the first month the assistant held 2.3 million conversations, two-thirds of customer-service chats, equivalent work of 700 full-time agents, repeat inquiries down 25%, resolution under 2 minutes against 11 minutes before, and an estimated $40 million profit improvement for 2024.",
      },
      {
        id: "klarna-sec",
        title: "Klarna SEC exhibit, November 2025 presentation",
        url: "https://www.sec.gov/Archives/edgar/data/2003292/000162828025052805/exhibit992klarnapresenta.htm",
        published: "November 2025",
        accessDate: filed,
        sentence:
          "A Klarna exhibit filed with the SEC, in a November 2025 presentation, says 28 million annual conversations, 81% of customer-service chats solved, equivalent work of 853 full-time agents, and $58 million of annual cost savings, with satisfaction on par with human agents. The filing note says those cost savings are estimations from errand volume between October 2024 and September 2025.",
      },
      {
        id: "klarna-openai",
        title: "OpenAI on Klarna",
        url: "https://openai.com/index/klarna/",
        published: "Not dated in the series list",
        accessDate: filed,
        sentence:
          "OpenAI's write-up repeats the first-month figures from Klarna's release. This card does not file a separate figure from that page.",
      },
    ],
    results: [
      { id: "klarna-2-3", figure: "2.3 million conversations in the first month", kind: "result", sourceId: "klarna-press" },
      { id: "klarna-two-thirds", figure: "two-thirds of customer-service chats in the first month", kind: "result", sourceId: "klarna-press" },
      { id: "klarna-700", figure: "equivalent work of 700 full-time agents", kind: "result", sourceId: "klarna-press" },
      { id: "klarna-25", figure: "repeat inquiries down 25%", kind: "result", sourceId: "klarna-press" },
      { id: "klarna-minutes", figure: "resolution under 2 minutes, against 11 minutes before", kind: "result", sourceId: "klarna-press" },
      { id: "klarna-40m", figure: "an estimated $40 million profit improvement for 2024", kind: "estimate", sourceId: "klarna-press", note: "Release estimate. Keep it on its own line, off the later filing." },
      { id: "klarna-28m", figure: "28 million annual conversations", kind: "result", sourceId: "klarna-sec", note: "November 2025 presentation. Separate from the first-month line." },
      { id: "klarna-81", figure: "81% of customer-service chats solved", kind: "result", sourceId: "klarna-sec" },
      { id: "klarna-853", figure: "equivalent work of 853 full-time agents", kind: "result", sourceId: "klarna-sec" },
      { id: "klarna-58m", figure: "$58 million of annual cost savings", kind: "estimate", sourceId: "klarna-sec", note: "The filing says this is an estimate, from errand volume between October 2024 and September 2025." },
    ],
    critique: [
      { id: "klarna-c1", point: "Low swarm fit. One assistant. Do not narrate it as a swarm." },
      { id: "klarna-c2", point: "Keep the 2024 profit estimate and the 2025 cost-savings estimate on separate lines." },
      { id: "klarna-c3", point: "The filing itself says the cost-savings figure is an estimate." },
    ],
  },
  {
    id: "kalshi",
    index: "11",
    company: "Kalshi",
    title: "Front-line support with Fin",
    sector: "Prediction markets",
    country: "United States",
    swarmFit: "low",
    swarmNote:
      "Low swarm fit. One agent, not a swarm. A small operations team handed front-line support to Fin and kept the escalations.",
    confidence: "medium",
    confidenceNote:
      "Medium. Vendor customer story. The two-million figure is a projection. Mark it as a forecast if it is mentioned at all.",
    problem:
      "Front-line support for a prediction market, with a small operations team. One agent takes conversations. People keep the escalations. A volume figure on the page is a projection, not a result.",
    jobs:
      "One agent, Fin, handles front-line support. The operations team kept the escalations. One agent, not a swarm.",
    tools:
      "Fin, on Intercom's customer story. No second agent product is named in the filed sentences.",
    copy:
      "Hand front-line support to one agent and keep escalations with people. If you mention the large future volume, mark it as a projection. Do not call this a swarm.",
    risks:
      "Vendor customer story. Low swarm fit. The two-million conversations figure is a forecast on that page, not a result. Do not let a short cut promote it.",
    sources: [
      {
        id: "kalshi-fin",
        title: "Fin on Kalshi",
        url: "https://fin.ai/customers/kalshi",
        published: "Not dated in the series list",
        accessDate: filed,
        sentence:
          "Intercom's customer story says Fin resolves around 80% of the conversations it is in, more than 80,000 a month, and that median resolution time fell from roughly 23 hours to minutes. A projected two million conversations is a forecast on that page, not a result.",
      },
    ],
    results: [
      { id: "kalshi-80", figure: "Fin resolves around 80% of the conversations it is in", kind: "result", sourceId: "kalshi-fin" },
      { id: "kalshi-80000", figure: "more than 80,000 conversations a month", kind: "result", sourceId: "kalshi-fin" },
      { id: "kalshi-23", figure: "median resolution time fell from roughly 23 hours to minutes", kind: "result", sourceId: "kalshi-fin" },
      { id: "kalshi-forecast", figure: "a projected two million conversations", kind: "forecast", sourceId: "kalshi-fin", note: "A forecast on the page, not a result." },
    ],
    critique: [
      { id: "kalshi-c1", point: "Low swarm fit. One agent, not a swarm." },
      { id: "kalshi-c2", point: "The two-million conversations figure is a forecast. Do not file it as a result." },
      { id: "kalshi-c3", point: "Vendor customer story. The operations team kept the escalations. Keep that in the cut." },
    ],
  },
];

export function getCase(id) {
  return cases.find((item) => item.id === id) || null;
}
