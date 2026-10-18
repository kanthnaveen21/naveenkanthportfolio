import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const nav = [
  { to: "/work", label: "Works" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="font-display text-3xl tracking-wide text-foreground">
            NAVEEN<span className="text-primary">KANTH</span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 border border-border px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <span className="flex size-5 items-center justify-center bg-primary text-[10px] text-primary-foreground">→</span>
            Let's talk
          </Link>
        </div>
        <nav className="flex items-center justify-center gap-6 border-t border-border px-6 py-2 md:hidden">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground data-[status=active]:text-primary"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="fade-up">{children}</main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs uppercase tracking-widest text-muted-foreground">
          <span>© 2026 Naveen Kanth Munagala</span>
          <div className="flex gap-6">
            <a className="ink-link hover:text-primary" href="tel:+918331865517">+91 83318 65517</a>
            <a className="ink-link hover:text-primary" href="mailto:kanthnaveen21@gmail.com">Email</a>
            <a className="ink-link hover:text-primary" href="https://www.linkedin.com/in/naveen-m-307b6b1b7" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function PageTitle({ eyebrow, title }: { eyebrow: string; title: ReactNode }) {
  return (
    <header className="mx-auto mb-12 max-w-6xl border-b border-border px-6 pb-8 pt-16">
      <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
        <span className="inline-block size-1.5 bg-primary" />{eyebrow}
      </p>
      <h1 className="mt-4 font-display text-6xl leading-[0.95] tracking-wide text-foreground lg:text-8xl">{title}</h1>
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
