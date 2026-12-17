// Short comparisons. Owlee facts come from owlee.io and the Owlee README.
// Competitor cells stay on public product facts. No pricing, no benchmarks.
export const comparisons = [
  {
    slug: "owlee-vs-sentry",
    name: "Sentry",
    title: "Owlee vs Sentry",
    description:
      "Owlee is one self-hosted Go binary for errors, session replay, logs, traces, uptime and status pages. Sentry is a deeper APM and SDK platform with a heavier self-host stack.",
    summary: "Status pages and one Go binary, against Sentry's deeper APM and SDKs.",
    answer:
      "Owlee does error tracking, session replay, logs and traces, and includes public status pages, in one Go binary. Sentry goes deeper on APM and SDKs. Self-hosting Sentry is a large multi-service stack.",
    pickOwlee: [
      "You want errors, replay, logs, traces, uptime and status pages in one install.",
      "You want Apache 2.0, one Go server, and SQLite or Postgres.",
    ],
    pickOther: [
      "You want Sentry's deeper APM and broader SDK coverage.",
      "You will run Sentry's multi-service stack, or use Sentry cloud.",
    ],
    rows: [
      { label: "Install", owlee: "One Go binary, SQLite or Postgres", other: "Multi-service stack, or Sentry cloud" },
      { label: "Errors and replay", owlee: "Sentry SDKs and session replay", other: "Errors, replay, and a broader SDK set" },
      { label: "Logs and traces", owlee: "OpenTelemetry logs and traces", other: "Logs, traces, and deeper APM" },
      { label: "Uptime", owlee: "HTTP and TCP monitors, incidents", other: "URL uptime checks" },
      { label: "Status pages", owlee: "Public pages on your hostname", other: "No status page product" },
      { label: "Maturity", owlee: "v0.1.0", other: "Mature product" },
    ],
  },
  {
    slug: "owlee-vs-uptime-kuma",
    name: "Uptime Kuma",
    title: "Owlee vs Uptime Kuma",
    description:
      "Owlee is one Go binary for uptime, status pages, errors, logs, traces and cookieless analytics. Uptime Kuma is a mature self-hosted tool for uptime and status pages.",
    summary: "Uptime and status pages, plus errors, logs and analytics, against a mature uptime tool.",
    answer:
      "Both are self-hosted and cover uptime monitors and status pages. Owlee also does incidents, errors, session replay, logs, traces and cookieless analytics in the same Go binary. Uptime Kuma stays a mature tool for uptime and status pages.",
    pickOwlee: [
      "You want errors, logs, traces and analytics in the same app as uptime.",
      "You want one Apache 2.0 Go binary, with SQLite or Postgres.",
    ],
    pickOther: [
      "You only need uptime monitors and status pages.",
      "You want a mature tool for that, with more check types.",
    ],
    rows: [
      { label: "Scope", owlee: "Uptime, status pages, incidents, errors, replay, logs, traces, analytics", other: "Uptime monitors and status pages" },
      { label: "Checks", owlee: "HTTP and TCP, plus private-network agents", other: "HTTP, TCP, ping, DNS, Docker and more" },
      { label: "App", owlee: "One Go binary, SQLite or Postgres", other: "Self-hosted Node app" },
      { label: "Maturity", owlee: "v0.1.0", other: "Mature monitoring tool" },
    ],
  },
  {
    slug: "owlee-vs-better-stack",
    name: "Better Stack",
    title: "Owlee vs Better Stack",
    description:
      "Owlee is a self-hosted, Apache 2.0 app for uptime, status pages, incidents, logs, errors and analytics. Better Stack is a managed SaaS for uptime, status pages, incidents and logs.",
    summary: "Self-hosted Apache 2.0, against a managed SaaS for uptime, status pages, incidents and logs.",
    answer:
      "Owlee is self-hosted and Apache 2.0: one Go binary for uptime, status pages, incidents, logs, errors, traces and cookieless analytics. Better Stack is a managed SaaS for uptime, status pages, incidents and logs.",
    pickOwlee: [
      "You want to run it yourself, under Apache 2.0.",
      "You want errors, session replay and cookieless analytics in the same binary.",
    ],
    pickOther: [
      "You want a managed service, not a server to run.",
      "You want their hosted uptime, status page, incident and log product.",
    ],
    rows: [
      { label: "Hosting", owlee: "Self-hosted, one Go binary, Apache 2.0", other: "Managed SaaS" },
      { label: "Maturity", owlee: "v0.1.0", other: "Hosted product" },
    ],
  },
  {
    slug: "owlee-vs-posthog",
    name: "PostHog",
    title: "Owlee vs PostHog",
    description:
      "Owlee is one Go binary with cookieless analytics, session replay, uptime, status pages and errors. PostHog is a full product analytics suite with feature flags and experiments.",
    summary: "Cookieless analytics and monitoring in one binary, against PostHog's product analytics suite.",
    answer:
      "Owlee is cookieless web analytics, session replay, uptime, status pages and error tracking in one Go binary. It accepts PostHog SDKs and has feature flags for those SDKs. PostHog is the full product analytics suite, with feature flags and experiments.",
    pickOwlee: [
      "You want lightweight cookieless analytics, plus uptime and status pages, in one binary.",
      "You want a small self-host, not PostHog's larger stack.",
    ],
    pickOther: [
      "You want product analytics, feature flags and experiments as the main product.",
      "You want PostHog Cloud, or you will run PostHog's larger self-host.",
    ],
    rows: [
      { label: "Analytics", owlee: "Cookieless page views, events, Web Vitals", other: "Product analytics and web analytics" },
      { label: "Feature flags", owlee: "Rollouts, variants and payloads for PostHog SDKs", other: "Feature flags and experiments" },
      { label: "Uptime and status pages", owlee: "Built in", other: "Not a PostHog product" },
      { label: "App", owlee: "One Go binary, Apache 2.0, v0.1.0", other: "PostHog Cloud, or a larger self-host" },
    ],
  },
  {
    slug: "owlee-vs-oneuptime",
    name: "OneUptime",
    title: "Owlee vs OneUptime",
    description:
      "Owlee is one Go binary for a small self-host. OneUptime is a full observability platform. Its install runs an app, probes, Postgres, ClickHouse and Valkey.",
    summary: "One Go binary, against OneUptime's multi-container observability platform.",
    answer:
      "Owlee is one Go binary (SQLite or Postgres) for uptime, status pages, incidents, errors, replay, logs, traces and cookieless analytics. OneUptime is a full observability platform. Self-hosting it runs an app, probes, Postgres, ClickHouse and Valkey.",
    pickOwlee: [
      "You want a single binary and a small install.",
      "SQLite or Postgres is enough, and v0.1.0 covers what you need.",
    ],
    pickOther: [
      "You want the broader platform, including metrics.",
      "You will run its multi-container install.",
    ],
    rows: [
      { label: "Install", owlee: "One Go binary, SQLite or Postgres", other: "App, probes, Postgres, ClickHouse and Valkey" },
      { label: "Scope", owlee: "Uptime, status pages, incidents, errors, replay, logs, traces, analytics", other: "Monitors, status pages, incidents, logs, metrics, traces, exceptions" },
      { label: "Maturity", owlee: "v0.1.0", other: "Broader platform" },
    ],
  },
];
