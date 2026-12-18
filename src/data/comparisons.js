// Owlee facts come from the coollabsio/owlee README and docs/usage.md.
// Rival cells stay on well known public product facts. No pricing, no benchmarks.
// A cell is true (has it) or false (does not). An Owlee gap that is being
// worked on sets `status` to "progress" or "planned" and lists its `issues`.
const cron = { label: "Cron and heartbeat monitors", owlee: false, status: "progress", issues: [86, 98] };
const singleBinary = { label: "Self-host as one binary", owlee: true };
const managedCloud = { label: "Managed cloud", owlee: false };
const selfHosted = { label: "Self-hosted", owlee: true };
const subscribers = { label: "Status page subscribers", owlee: false };

export const categories = [
  { id: "uptime", title: "Uptime and status pages" },
  { id: "errors", title: "Error tracking" },
  { id: "observability", title: "Logs, traces and observability" },
  { id: "analytics", title: "Web and product analytics" },
];

export const comparisons = [
  {
    slug: "owlee-vs-sentry",
    category: "errors",
    name: "Sentry",
    title: "Owlee vs Sentry",
    description:
      "Owlee vs Sentry: a short, honest comparison. Owlee takes Sentry SDK errors and replays in one self-hosted Go binary, with uptime and status pages. Sentry goes deeper on performance.",
    summary: "Sentry SDK errors and replay in one binary, against Sentry's deeper performance tooling.",
    answer:
      "Pick Owlee if you want Sentry SDK errors, replay, uptime and status pages in one small self-hosted app. Pick Sentry if you need performance monitoring, cron monitors or a managed cloud today.",
    rows: [
      { label: "Errors from Sentry SDKs", owlee: true, other: true },
      { label: "Session replay", owlee: true, other: true },
      { label: "Logs and distributed traces", owlee: true, other: true },
      { label: "Performance from Sentry SDK transactions", owlee: false, other: true, status: "planned", issues: [89] },
      { ...cron, other: true },
      { label: "User feedback", owlee: false, other: true, status: "planned", issues: [88] },
      { label: "Uptime monitors", owlee: true, other: true },
      { label: "Public status pages", owlee: true, other: false },
      { label: "Cookieless web analytics", owlee: true, other: false },
      { ...singleBinary, other: false },
      { label: "Apache 2.0 license", owlee: true, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want errors, replay, uptime and status pages in one install.",
      "You want to keep your Sentry SDKs and run a small server.",
    ],
    pickOther: [
      "You need performance monitoring from Sentry SDKs now.",
      "You want a managed service, or a mature product.",
    ],
    faq: [
      {
        q: "Do I need to change my Sentry SDK code?",
        a: "No. Point the SDK DSN at Owlee. It stores errors and browser replays. Send logs and traces with OpenTelemetry.",
      },
    ],
  },
  {
    slug: "owlee-vs-uptime-kuma",
    category: "uptime",
    name: "Uptime Kuma",
    title: "Owlee vs Uptime Kuma",
    description:
      "Owlee vs Uptime Kuma: a short, honest comparison. Both are free, self-hosted uptime monitors with status pages. Owlee adds errors, logs, traces and analytics. Uptime Kuma has more check types.",
    summary: "Uptime and status pages plus errors, logs and analytics, against a mature uptime tool.",
    answer:
      "Pick Uptime Kuma if you only need uptime checks and status pages, with many check types. Pick Owlee if you also want errors, logs, traces and analytics in the same app.",
    rows: [
      { label: "HTTP and TCP monitors", owlee: true, other: true },
      { label: "Postgres, MySQL and Redis checks", owlee: true, other: true },
      { label: "Ping and DNS monitors", owlee: false, other: true },
      { ...cron, label: "Push and heartbeat monitors", other: true },
      { label: "Public status pages", owlee: true, other: true },
      { label: "Maintenance windows", owlee: true, other: true },
      { label: "Error tracking and session replay", owlee: true, other: false },
      { label: "Logs and traces", owlee: true, other: false },
      { label: "Cookieless web analytics", owlee: true, other: false },
      { label: "Free and open source", owlee: true, other: true },
    ],
    pickOwlee: [
      "You want errors, logs and analytics next to your uptime checks.",
      "You want to check private networks with small agents.",
    ],
    pickOther: [
      "You only need uptime checks and status pages.",
      "You need ping, DNS or push monitors, or many alert channels.",
    ],
    faq: [
      {
        q: "Which alert channels does Owlee have?",
        a: "Email, webhooks, Slack, Discord and Telegram. Uptime Kuma supports many more.",
      },
    ],
  },
  {
    slug: "owlee-vs-better-stack",
    category: "uptime",
    name: "Better Stack",
    title: "Owlee vs Better Stack",
    description:
      "Owlee vs Better Stack: a short, honest comparison. Owlee is free, Apache 2.0 and self-hosted. Better Stack is a managed service for uptime, status pages, incidents, on-call and logs.",
    summary: "Free and self-hosted, against a managed service with on-call.",
    answer:
      "Pick Better Stack if you want a managed service with on-call and phone alerts. Pick Owlee if you want to run it yourself, for free, with errors and analytics included.",
    rows: [
      { label: "Uptime monitors", owlee: true, other: true },
      { ...cron, other: true },
      { label: "Public status pages", owlee: true, other: true },
      { label: "Incidents", owlee: true, other: true },
      { label: "On-call schedules", owlee: false, other: true },
      { label: "Logs", owlee: true, other: true },
      { label: "Self-hosted", owlee: true, other: false },
      { label: "Open source", owlee: true, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want to run it on your own server, for free.",
      "You want errors, replay and web analytics in the same app.",
    ],
    pickOther: [
      "You want a managed service, not a server to run.",
      "You need on-call schedules and phone alerts.",
    ],
    faq: [
      {
        q: "Does Owlee have a hosted version?",
        a: "No. You run it yourself as one binary or one Docker container.",
      },
    ],
  },
  {
    slug: "owlee-vs-posthog",
    category: "analytics",
    name: "PostHog",
    title: "Owlee vs PostHog",
    description:
      "Owlee vs PostHog: a short, honest comparison. Owlee takes PostHog SDKs for cookieless analytics and feature flags, with uptime and status pages. PostHog is a full product analytics suite.",
    summary: "Web analytics and monitoring in one binary, against a full product analytics suite.",
    answer:
      "Pick PostHog if product analytics, experiments and surveys are the main job. Pick Owlee if you want simple web analytics plus uptime, status pages and errors in one small app.",
    rows: [
      { label: "Web analytics", owlee: true, other: true },
      { label: "Product analytics, funnels and retention", owlee: false, other: true },
      { label: "Session replay", owlee: true, other: true },
      { label: "Feature flags", owlee: true, other: true },
      { label: "Experiments", owlee: false, other: true },
      { label: "Surveys", owlee: false, other: true },
      { label: "Error tracking", owlee: true, other: true },
      { label: "Uptime monitors", owlee: true, other: false },
      { label: "Public status pages", owlee: true, other: false },
      { ...singleBinary, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want web analytics, uptime and status pages in one app.",
      "You want a small self-host, not a large stack.",
    ],
    pickOther: [
      "You need funnels, experiments or surveys.",
      "You want a managed service, or a mature product.",
    ],
    faq: [
      {
        q: "Can I keep my PostHog SDKs?",
        a: "Yes. Owlee accepts PostHog SDK events and serves feature flags to them.",
      },
    ],
  },
  {
    slug: "owlee-vs-oneuptime",
    category: "observability",
    name: "OneUptime",
    title: "Owlee vs OneUptime",
    description:
      "Owlee vs OneUptime: a short, honest comparison. Both are open source and self-hosted. Owlee is one Go binary. OneUptime is a larger platform with on-call and metrics, and a multi-container install.",
    summary: "One Go binary, against a multi-container observability platform.",
    answer:
      "Pick OneUptime if you need on-call, metrics and many monitor types, and can run its multi-container stack. Pick Owlee if you want one small binary that covers uptime, status pages, errors, logs and traces.",
    rows: [
      { label: "Uptime monitors", owlee: true, other: true },
      { ...cron, other: true },
      { label: "Public status pages", owlee: true, other: true },
      { label: "Incidents and maintenance", owlee: true, other: true },
      { label: "On-call schedules", owlee: false, other: true },
      { label: "Logs and traces", owlee: true, other: true },
      { label: "Metrics", owlee: false, other: true },
      { label: "Error tracking", owlee: true, other: true },
      { ...singleBinary, other: false },
      { label: "Open source", owlee: true, other: true },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want one binary with SQLite or Postgres.",
      "You want session replay and web analytics too.",
    ],
    pickOther: [
      "You need on-call schedules or metrics.",
      "You can run an app, probes, Postgres, ClickHouse and Valkey.",
    ],
    faq: [
      {
        q: "Does Owlee store metrics?",
        a: "No. It accepts OpenTelemetry metrics but does not store them yet.",
      },
    ],
  },
  {
    slug: "owlee-vs-statuspage",
    category: "uptime",
    name: "Statuspage",
    title: "Owlee vs Statuspage",
    description:
      "Owlee vs Atlassian Statuspage: a short, honest comparison. Owlee is free and self-hosted, with status pages driven by its own uptime checks. Statuspage is a managed page with email and SMS subscribers.",
    summary: "Status pages fed by your own checks, against a managed page with subscribers.",
    answer:
      "Pick Statuspage if you need email and SMS updates for subscribers on a managed page. Pick Owlee if you want status pages driven by your own uptime checks, on your own server, for free.",
    rows: [
      { label: "Public status pages", owlee: true, other: true },
      { label: "Custom hostname", owlee: true, other: true },
      { label: "Incidents and maintenance", owlee: true, other: true },
      { ...subscribers, label: "Email and SMS subscribers", other: true },
      { label: "Third-party components", owlee: false, other: true },
      { label: "Private pages for employees", owlee: false, other: true },
      { label: "Built-in uptime monitors", owlee: true, other: false },
      { label: "Errors, logs and analytics", owlee: true, other: false },
      { ...selfHosted, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want the page to update from your own uptime checks.",
      "You want to run it yourself, for free.",
    ],
    pickOther: [
      "You need email or SMS updates for subscribers.",
      "You want a managed page with no server to run.",
    ],
    faq: [
      {
        q: "Can visitors subscribe to an Owlee status page?",
        a: "Not yet. Owlee alerts your team by email, webhooks, Slack, Discord and Telegram.",
      },
    ],
  },
  {
    slug: "owlee-vs-instatus",
    category: "uptime",
    name: "Instatus",
    title: "Owlee vs Instatus",
    description:
      "Owlee vs Instatus: a short, honest comparison. Owlee is free, Apache 2.0 and self-hosted. Instatus is a managed service for status pages, monitoring, error tracking and on-call.",
    summary: "Free and self-hosted, against a managed status page with on-call.",
    answer:
      "Pick Instatus if you want a managed service with status page subscribers and on-call. Pick Owlee if you want to self-host for free, with logs, traces and web analytics too.",
    rows: [
      { label: "Uptime monitors", owlee: true, other: true },
      { label: "Public status pages", owlee: true, other: true },
      { ...subscribers, other: true },
      { label: "Incidents and maintenance", owlee: true, other: true },
      { label: "On-call schedules", owlee: false, other: true },
      { label: "Error tracking", owlee: true, other: true },
      { label: "Cookieless web analytics", owlee: true, other: false },
      { ...selfHosted, other: false },
      { label: "Open source", owlee: true, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want to run it on your own server, for free.",
      "You want logs, traces and web analytics in the same app.",
    ],
    pickOther: [
      "You want a managed service, not a server to run.",
      "You need on-call paging or status page subscribers.",
    ],
    faq: [
      {
        q: "Does Owlee have on-call schedules?",
        a: "No. Alerts go to email, webhooks, Slack, Discord and Telegram channels.",
      },
    ],
  },
  {
    slug: "owlee-vs-uptimerobot",
    category: "uptime",
    name: "UptimeRobot",
    title: "Owlee vs UptimeRobot",
    description:
      "Owlee vs UptimeRobot: a short, honest comparison. Owlee is free and self-hosted, with errors, logs and analytics next to uptime. UptimeRobot is a managed monitor with more check types and regions.",
    summary: "Self-hosted uptime plus errors and logs, against a managed monitor with more check types.",
    answer:
      "Pick UptimeRobot if you want a managed monitor with many check types, several regions and a mobile app. Pick Owlee if you want to self-host it, with errors, logs and analytics in the same app.",
    rows: [
      { label: "HTTP, keyword and TCP monitors", owlee: true, other: true },
      { label: "Ping and DNS monitors", owlee: false, other: true },
      { ...cron, other: true },
      { label: "Checks from several regions", owlee: false, other: true },
      { label: "Public status pages", owlee: true, other: true },
      { ...subscribers, other: true },
      { label: "Maintenance windows", owlee: true, other: true },
      { label: "SMS and voice call alerts", owlee: false, other: true },
      { label: "Mobile app", owlee: false, other: true },
      { label: "Errors, logs and traces", owlee: true, other: false },
      { ...selfHosted, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want to run it on your own server, for free.",
      "You want errors, logs and analytics next to your checks.",
    ],
    pickOther: [
      "You want a managed service with checks from several regions.",
      "You need ping, DNS or cron monitors, or SMS alerts.",
    ],
    faq: [
      {
        q: "Can Owlee check from more than one location?",
        a: "Each check runs from the Owlee server or from one agent. There is no check from a second region before an alert.",
      },
    ],
  },
  {
    slug: "owlee-vs-gatus",
    category: "uptime",
    name: "Gatus",
    title: "Owlee vs Gatus",
    description:
      "Owlee vs Gatus: a short, honest comparison. Both are free, Apache 2.0, self-hosted Go apps with status pages. Gatus has more check types and alert providers. Owlee adds a web dashboard, errors, logs and analytics.",
    summary: "A web dashboard with errors and logs, against a YAML-driven health dashboard.",
    answer:
      "Pick Gatus if you want checks in a YAML file, with many check types and alert providers. Pick Owlee if you want to set things up in a web dashboard, and want errors, logs and analytics too.",
    rows: [
      { label: "HTTP and TCP monitors", owlee: true, other: true },
      { label: "ICMP, DNS and SSH monitors", owlee: false, other: true },
      { ...cron, label: "Push and heartbeat monitors", other: true },
      { label: "Set up in a web dashboard", owlee: true, other: false },
      { label: "Public status pages", owlee: true, other: true },
      { label: "Maintenance windows", owlee: true, other: true },
      { label: "PagerDuty, Teams and many more alerts", owlee: false, other: true },
      { label: "Error tracking and session replay", owlee: true, other: false },
      { label: "Logs, traces and web analytics", owlee: true, other: false },
      { ...singleBinary, other: true },
      { label: "Apache 2.0 license", owlee: true, other: true },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want to add monitors and status pages in a web app.",
      "You want errors, logs and analytics in the same install.",
    ],
    pickOther: [
      "You want your checks in a config file in git.",
      "You need ICMP, DNS or SSH checks, or many alert providers.",
    ],
    faq: [
      {
        q: "Can I keep checks in a file with Owlee?",
        a: "Agent checks live in environment variables or a TOML file. Server checks are set in the web app or the API.",
      },
    ],
  },
  {
    slug: "owlee-vs-upptime",
    category: "uptime",
    name: "Upptime",
    title: "Owlee vs Upptime",
    description:
      "Owlee vs Upptime: a short, honest comparison. Upptime is a free uptime monitor and status page run by GitHub Actions, with no server. Owlee runs on your server, checks more often and adds errors and logs.",
    summary: "A server of your own, against a monitor that runs on GitHub Actions.",
    answer:
      "Pick Upptime if you want a free uptime monitor and status page with no server, run by GitHub Actions. Pick Owlee if you want checks every 15 seconds, private network checks, and errors and logs in one app.",
    rows: [
      { label: "No server to run", owlee: false, other: true },
      { label: "HTTP monitors", owlee: true, other: true },
      { label: "Checks more often than every 5 minutes", owlee: true, other: false },
      { label: "Private network checks with agents", owlee: true, other: false },
      { label: "Public status pages", owlee: true, other: true },
      { label: "Custom hostname", owlee: true, other: true },
      { label: "Incidents open and close on their own", owlee: true, other: true },
      { label: "Error tracking and logs", owlee: true, other: false },
      { label: "Cookieless web analytics", owlee: true, other: false },
      { label: "Free and open source", owlee: true, other: true },
    ],
    pickOwlee: [
      "You want checks every 15 seconds, not every 5 minutes.",
      "You want errors, logs and analytics in the same app.",
    ],
    pickOther: [
      "You do not want to run a server.",
      "You want your uptime history in a git repository.",
    ],
    faq: [
      {
        q: "Does Owlee need a server?",
        a: "Yes. It runs as one binary or one Docker container on your own server.",
      },
    ],
  },
  {
    slug: "owlee-vs-checkly",
    category: "uptime",
    name: "Checkly",
    title: "Owlee vs Checkly",
    description:
      "Owlee vs Checkly: a short, honest comparison. Owlee is free and self-hosted, with HTTP and TCP checks, errors and analytics. Checkly is a managed service for Playwright browser checks and monitoring as code.",
    summary: "Simple self-hosted checks, against managed Playwright monitoring as code.",
    answer:
      "Pick Checkly if you need Playwright browser checks from many regions, defined as code, in a managed service. Pick Owlee if you want simple HTTP and TCP checks with errors, logs and analytics, on your own server.",
    rows: [
      { label: "HTTP and TCP checks", owlee: true, other: true },
      { label: "Playwright browser checks", owlee: false, other: true },
      { ...cron, other: true },
      { label: "Checks from many regions", owlee: false, other: true },
      { label: "Private network checks", owlee: true, other: true },
      { label: "Checks as code with a CLI", owlee: false, other: true },
      { label: "Public status pages", owlee: true, other: true },
      { label: "Error tracking and session replay", owlee: true, other: false },
      { label: "Cookieless web analytics", owlee: true, other: false },
      { ...selfHosted, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want to run it on your own server, for free.",
      "You want errors, replay and analytics next to your checks.",
    ],
    pickOther: [
      "You need browser checks for login or checkout flows.",
      "You want checks in code, run from many regions.",
    ],
    faq: [
      {
        q: "Can Owlee run browser checks?",
        a: "No. Owlee checks HTTP and TCP, and Postgres, MySQL and Redis through agents.",
      },
    ],
  },
  {
    slug: "owlee-vs-pingdom",
    category: "uptime",
    name: "Pingdom",
    title: "Owlee vs Pingdom",
    description:
      "Owlee vs Pingdom: a short, honest comparison. Owlee is free and self-hosted, with errors, logs and status pages. Pingdom is a managed service for uptime checks from many locations, transaction checks and real user monitoring.",
    summary: "Free and self-hosted, against managed checks from many locations.",
    answer:
      "Pick Pingdom if you want managed uptime checks from many locations, transaction checks and real user monitoring. Pick Owlee if you want to self-host for free, with errors, logs and status pages in one app.",
    rows: [
      { label: "Uptime monitors", owlee: true, other: true },
      { label: "Checks from many locations", owlee: false, other: true },
      { label: "Transaction checks", owlee: false, other: true },
      { label: "Core Web Vitals from real visitors", owlee: true, other: true },
      { label: "Public status pages", owlee: true, other: true },
      { label: "Error tracking and session replay", owlee: true, other: false },
      { label: "Logs and traces", owlee: true, other: false },
      { ...selfHosted, other: false },
      { label: "Open source", owlee: true, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want to run it on your own server, for free.",
      "You want errors, logs and traces in the same app.",
    ],
    pickOther: [
      "You need checks from many locations, or transaction checks.",
      "You want a managed service with a long track record.",
    ],
    faq: [
      {
        q: "Does Owlee measure page speed?",
        a: "Yes. Its analytics records Core Web Vitals from real visitors. It has no synthetic page speed tests.",
      },
    ],
  },
  {
    slug: "owlee-vs-glitchtip",
    category: "errors",
    name: "GlitchTip",
    title: "Owlee vs GlitchTip",
    description:
      "Owlee vs GlitchTip: a short, honest comparison. Both are open source, self-hosted and take Sentry SDK errors, with uptime checks. GlitchTip has performance and heartbeats. Owlee adds replay, traces and analytics.",
    summary: "Sentry SDK errors with replay in one binary, against errors with performance data.",
    answer:
      "Both take Sentry SDK errors and run uptime checks. Pick GlitchTip if you need performance data or heartbeat monitors today. Pick Owlee if you want session replay, OpenTelemetry traces and web analytics in one binary.",
    rows: [
      { label: "Errors from Sentry SDKs", owlee: true, other: true },
      { label: "Session replay", owlee: true, other: false },
      { label: "Performance from Sentry SDK transactions", owlee: false, other: true, status: "planned", issues: [89] },
      { label: "Logs from Sentry SDKs", owlee: false, other: true, status: "planned", issues: [87] },
      { label: "Uptime monitors", owlee: true, other: true },
      { ...cron, label: "Heartbeat monitors", other: true },
      { label: "Cookieless web analytics", owlee: true, other: false },
      { ...singleBinary, other: false },
      { label: "Open source", owlee: true, other: true },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want session replay with your errors.",
      "You want traces and web analytics in the same install.",
    ],
    pickOther: [
      "You need performance data from Sentry SDKs now.",
      "You need heartbeat monitors, or a managed option.",
    ],
    faq: [
      {
        q: "Can I move from GlitchTip to Owlee?",
        a: "Yes. Point your Sentry SDK DSN at Owlee. Old events stay in GlitchTip.",
      },
    ],
  },
  {
    slug: "owlee-vs-bugsink",
    category: "errors",
    name: "Bugsink",
    title: "Owlee vs Bugsink",
    description:
      "Owlee vs Bugsink: a short, honest comparison. Both are self-hosted and take Sentry SDK errors. Bugsink focuses on error tracking only. Owlee adds replay, uptime, status pages, logs and traces, under Apache 2.0.",
    summary: "Errors plus replay, uptime and logs, against a focused error tracker.",
    answer:
      "Both are self-hosted and take Sentry SDK errors. Pick Bugsink if you only need error tracking, in a focused tool. Pick Owlee if you also want replay, uptime, status pages, logs and traces.",
    rows: [
      { label: "Errors from Sentry SDKs", owlee: true, other: true },
      { label: "Source maps", owlee: true, other: true },
      { label: "Session replay", owlee: true, other: false },
      { label: "Logs and traces", owlee: true, other: false },
      { label: "Uptime monitors and status pages", owlee: true, other: false },
      { label: "Cookieless web analytics", owlee: true, other: false },
      { label: "Self-host in one container", owlee: true, other: true },
      { label: "OSI approved open source license", owlee: true, other: false },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want replay, uptime and logs next to your errors.",
      "You want an Apache 2.0 license.",
    ],
    pickOther: [
      "You only need error tracking, done well.",
      "You want a managed option hosted in the EU.",
    ],
    faq: [
      {
        q: "How do the licenses differ?",
        a: "Owlee is Apache 2.0. Bugsink uses the PolyForm Shield license, which is source available and bars competing products.",
      },
    ],
  },
  {
    slug: "owlee-vs-datadog",
    category: "observability",
    name: "Datadog",
    title: "Owlee vs Datadog",
    description:
      "Owlee vs Datadog: a short, honest comparison. Owlee is free and self-hosted, with uptime, status pages, errors, logs and traces. Datadog is a managed platform that goes much further, with metrics, APM, infrastructure and on-call.",
    summary: "One free self-hosted binary, against a large managed platform.",
    answer:
      "Pick Datadog if you need metrics, APM, infrastructure monitoring and on-call at scale, as a managed service. Pick Owlee if you want uptime, status pages, errors, logs and traces on your own server, for free.",
    rows: [
      { label: "Uptime and API checks", owlee: true, other: true },
      { label: "Browser tests", owlee: false, other: true },
      { label: "Public status pages", owlee: true, other: true },
      { label: "Error tracking", owlee: true, other: true },
      { label: "Session replay", owlee: true, other: true },
      { label: "Logs and traces", owlee: true, other: true },
      { label: "Metrics and infrastructure", owlee: false, other: true },
      { label: "On-call schedules", owlee: false, other: true },
      { ...selfHosted, other: false },
      { label: "Open source", owlee: true, other: false },
    ],
    pickOwlee: [
      "You want to run it on your own server, for free.",
      "You want one small app, not a large platform.",
    ],
    pickOther: [
      "You need metrics, APM and infrastructure monitoring.",
      "You want a managed service with many integrations.",
    ],
    faq: [
      {
        q: "Can I send OpenTelemetry data to Owlee?",
        a: "Yes, logs and traces over OTLP/HTTP. Metrics are accepted but not stored, and gRPC is not supported.",
      },
    ],
  },
  {
    slug: "owlee-vs-grafana",
    category: "observability",
    name: "Grafana",
    title: "Owlee vs Grafana",
    description:
      "Owlee vs Grafana: a short, honest comparison. Owlee is one Go binary for uptime, status pages, errors, logs and traces. Grafana's LGTM stack and Grafana Cloud go further on metrics, dashboards and scale.",
    summary: "One binary, against the LGTM stack and Grafana Cloud.",
    answer:
      "Pick Grafana if you need metrics, dashboards and logs and traces at scale, self-hosted as the LGTM stack or managed in Grafana Cloud. Pick Owlee if you want uptime, status pages, errors and logs in one small binary.",
    rows: [
      { label: "Logs and traces", owlee: true, other: true },
      { label: "Metrics", owlee: false, other: true },
      { label: "Custom dashboards", owlee: false, other: true },
      { label: "Uptime checks", owlee: true, other: true },
      { label: "Errors from Sentry SDKs", owlee: true, other: false },
      { label: "Session replay", owlee: true, other: true },
      { ...singleBinary, other: false },
      { label: "Open source", owlee: true, other: true },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want one binary with SQLite or Postgres.",
      "You want status pages and Sentry SDK errors built in.",
    ],
    pickOther: [
      "You need metrics and custom dashboards.",
      "You need to store logs and traces at large scale.",
    ],
    faq: [
      {
        q: "Does Owlee replace the LGTM stack?",
        a: "Only in part. It stores logs and traces, but not metrics, and has no custom dashboards. Grafana's uptime checks and session replay are part of Grafana Cloud.",
      },
    ],
  },
  {
    slug: "owlee-vs-signoz",
    category: "observability",
    name: "SigNoz",
    title: "Owlee vs SigNoz",
    description:
      "Owlee vs SigNoz: a short, honest comparison. Both are open source and take OpenTelemetry. SigNoz adds metrics, APM dashboards and alerts on ClickHouse. Owlee adds uptime, status pages, Sentry SDK errors and replay in one binary.",
    summary: "Uptime and errors with logs and traces, against an OpenTelemetry APM.",
    answer:
      "Both are open source and take OpenTelemetry. Pick SigNoz if you need metrics, APM dashboards and alerts on any signal. Pick Owlee if you want uptime, status pages, Sentry SDK errors and replay in one small binary.",
    rows: [
      { label: "OpenTelemetry logs and traces", owlee: true, other: true },
      { label: "Metrics", owlee: false, other: true },
      { label: "Custom dashboards", owlee: false, other: true },
      { label: "Errors from Sentry SDKs", owlee: true, other: false },
      { label: "Session replay", owlee: true, other: false },
      { label: "Public status pages", owlee: true, other: false },
      { label: "Cookieless web analytics", owlee: true, other: false },
      { ...singleBinary, other: false },
      { label: "Open source", owlee: true, other: true },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want uptime, status pages and errors with your traces.",
      "You want one binary, not a ClickHouse cluster.",
    ],
    pickOther: [
      "You need metrics and APM dashboards.",
      "You need alerts on any log, trace or metric.",
    ],
    faq: [
      {
        q: "What does each need to run?",
        a: "Owlee is one binary with SQLite or Postgres. SigNoz runs its server, an OpenTelemetry Collector and ClickHouse.",
      },
    ],
  },
  {
    slug: "owlee-vs-plausible",
    category: "analytics",
    name: "Plausible",
    title: "Owlee vs Plausible",
    description:
      "Owlee vs Plausible: a short, honest comparison. Both are cookieless web analytics you can self-host. Plausible is a mature analytics product. Owlee adds uptime, status pages, errors, logs and traces in one binary.",
    summary: "Analytics plus monitoring in one binary, against focused web analytics.",
    answer:
      "Both are cookieless web analytics you can self-host. Pick Plausible if analytics is the main job and you want a mature product. Pick Owlee if you want simple analytics plus uptime, status pages and errors in one binary.",
    rows: [
      { label: "Cookieless web analytics", owlee: true, other: true },
      { label: "Custom events", owlee: true, other: true },
      { label: "Public stats pages", owlee: true, other: true },
      { label: "Funnels", owlee: false, other: true },
      { label: "Revenue goals", owlee: false, other: true },
      { label: "Uptime and status pages", owlee: true, other: false },
      { label: "Error tracking", owlee: true, other: false },
      { ...singleBinary, other: false },
      { label: "Open source", owlee: true, other: true },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want analytics, uptime and errors in one app.",
      "You want one binary, not Postgres plus ClickHouse.",
    ],
    pickOther: [
      "Web analytics is the main job.",
      "You need funnels or revenue goals, on Plausible's cloud.",
    ],
    faq: [
      {
        q: "Can I self-host Plausible's funnels?",
        a: "No. Plausible keeps funnels and revenue goals for its cloud plans. Owlee has neither yet.",
      },
    ],
  },
  {
    slug: "owlee-vs-umami",
    category: "analytics",
    name: "Umami",
    title: "Owlee vs Umami",
    description:
      "Owlee vs Umami: a short, honest comparison. Both are free, cookieless analytics you can self-host. Umami goes deeper with funnels, retention and heatmaps. Owlee adds uptime, status pages, logs and traces.",
    summary: "Analytics plus uptime and logs, against deeper web and product analytics.",
    answer:
      "Both are free, cookieless analytics you can self-host. Pick Umami if you need funnels, retention, journeys and heatmaps. Pick Owlee if you want simpler analytics plus uptime, status pages, logs and traces.",
    rows: [
      { label: "Cookieless web analytics", owlee: true, other: true },
      { label: "Custom events", owlee: true, other: true },
      { label: "Funnels, retention and journeys", owlee: false, other: true },
      { label: "Heatmaps", owlee: false, other: true },
      { label: "Session replay", owlee: true, other: true },
      { label: "Error tracking", owlee: true, other: true },
      { label: "Short links", owlee: true, other: true },
      { label: "Uptime and status pages", owlee: true, other: false },
      { label: "Logs and traces", owlee: true, other: false },
      { ...singleBinary, other: false },
      { label: "Open source", owlee: true, other: true },
      { ...managedCloud, other: true },
    ],
    pickOwlee: [
      "You want uptime, status pages and logs next to analytics.",
      "You want one binary with SQLite or Postgres.",
    ],
    pickOther: [
      "You need funnels, retention, journeys or heatmaps.",
      "You want a managed option, or a mature analytics product.",
    ],
    faq: [
      {
        q: "What does each need to run?",
        a: "Owlee is one binary with SQLite or Postgres. Umami runs on Node.js with Postgres.",
      },
    ],
  },
];
