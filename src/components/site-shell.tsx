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
            Naveen Kanth<span className="italic">.</span>
          </Link>
          <p className="mt-4 font-serif text-2xl italic text-foreground">Senior Software Engineer · BI Developer</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Around 4 years turning complex data into clear insight with SQL Server, SSRS, SSIS and Power BI.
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
          <a className="ink-link hover:text-primary" href="tel:+918331865517">+91 83318 65517</a>
          <a className="ink-link hover:text-primary" href="mailto:kanthnaveen21@gmail.com">Email</a>
          <a className="ink-link hover:text-primary" href="https://www.linkedin.com/in/naveen-m-307b6b1b7" target="_blank" rel="noreferrer">LinkedIn</a>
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
  { title: "SAP to SSRS & Power BI Migration", role: "Senior Software Engineer · Clover Infotech", year: "2026", stack: "SSRS · Power BI · MS SQL · Snowflake", outcome: "Migrating SAP reports to SSRS and Power BI — redevelopment, data validation and output reconciliation, with role-based Row-Level Security and automated email subscriptions." },
  { title: "Vidyapeeth Centre Analytics", role: "Associate · PhysicsWallah", year: "2026", stack: "Power BI · Pandas · Google Sheets · Salesforce", outcome: "KPI dashboards for four education centres tracking enrolments, revenue collection and attendance, plus Salesforce analysis of counsellor and marketing productivity." },
  { title: "Production & Quality Dashboards", role: "PE · Cognizant", year: "2025", stack: "Power BI · Looker Studio · DAX · SQL", outcome: "Interactive dashboards for production, quality and management teams — recognised for Excellent Performance in June 2025." },
  { title: "Multi-source ETL & MIS Reporting", role: "PE · Cognizant", year: "2024", stack: "SSIS · SQL Server · Power BI Gateway", outcome: "SSIS packages loading multi-source data into SQL Server, feeding MBR/QBR/YBR reviews and team performance scorecards with scheduled refreshes." },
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
