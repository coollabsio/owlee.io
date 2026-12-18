// Owlee facts come from the coollabsio/owlee README and docs/usage.md.
// Rival cells stay on well known public product facts. No pricing, no benchmarks.
// A cell is true (has it) or false (does not). An Owlee gap that is being
// worked on sets `status` to "progress" or "planned" and lists its `issues`.
const cron = { label: "Cron and heartbeat monitors", owlee: false, status: "progress", issues: [86, 98] };
const singleBinary = { label: "Self-host as one binary", owlee: true };
const managedCloud = { label: "Managed cloud", owlee: false };

export const comparisons = [
  {
    slug: "owlee-vs-sentry",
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
];
