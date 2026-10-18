import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const nav = [
  { to: "/", label: "Index" },
  { to: "/work", label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(320px,38%)_1fr]">
      <aside className="border-b border-border px-8 py-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:border-b-0 lg:border-r lg:px-12 lg:py-14">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Portfolio — 2026</p>
          <Link to="/" className="mt-6 block font-serif text-6xl leading-none text-primary lg:text-7xl">
            Naveen<span className="italic">.</span>
          </Link>
          <p className="mt-4 font-serif text-2xl italic text-foreground">Senior Software Engineer</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            I design and build reliable, scalable systems — from distributed backends to calm, fast interfaces.
          </p>
          <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-3 lg:flex-col">
            {nav.map((n, i) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="group flex items-baseline gap-3 text-sm text-muted-foreground transition-colors hover:text-primary data-[status=active]:text-primary"
              >
                <span className="font-serif text-xs">0{i + 1}</span>
                <span className="ink-link">{n.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex gap-5 text-xs uppercase tracking-widest text-muted-foreground">
          <a className="ink-link hover:text-primary" href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
          <a className="ink-link hover:text-primary" href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="ink-link hover:text-primary" href="mailto:hello@naveen.dev">Email</a>
        </div>
      </aside>
      <main className="px-8 py-12 lg:px-16 lg:py-14">
        <div className="fade-up mx-auto max-w-3xl">{children}</div>
      </main>
    </div>
  );
}

export function PageTitle({ eyebrow, title }: { eyebrow: string; title: ReactNode }) {
  return (
    <header className="mb-12 border-b border-border pb-8">
      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{eyebrow}</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight text-primary lg:text-6xl">{title}</h1>
    </header>
  );
}

export const projects = [
  { title: "Realtime Payments Ledger", role: "Tech Lead", year: "2025", stack: "Go · Kafka · Postgres", outcome: "Processed 40M+ transactions/month with 99.99% uptime and cut reconciliation time by 80%." },
  { title: "Observability Platform", role: "Senior Engineer", year: "2024", stack: "TypeScript · OpenTelemetry · ClickHouse", outcome: "Unified logs, traces and metrics for 120 services; reduced incident resolution time by 45%." },
  { title: "Design System & Web Platform", role: "Frontend Architect", year: "2023", stack: "React · TanStack · Storybook", outcome: "Shipped a shared component library used by 9 product teams, halving UI build time." },
  { title: "ML Feature Store", role: "Senior Engineer", year: "2022", stack: "Python · Spark · Redis", outcome: "Served features at sub-10ms latency to recommendation models used by 5M users." },
];

export function head(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
