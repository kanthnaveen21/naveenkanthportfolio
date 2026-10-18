import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";

const nav = [
  { to: "/", label: "Home", hash: "", includeHash: true },
  { to: "/", label: "Skills", hash: "skills", includeHash: true },
  { to: "/about", label: "About", hash: "", includeHash: false },
  { to: "/experience", label: "Experience", hash: "", includeHash: false },
  { to: "/work", label: "Works", hash: "", includeHash: false },
  { to: "/projects", label: "Projects", hash: "", includeHash: false },
  { to: "/contact", label: "Contact", hash: "", includeHash: false },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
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
                key={n.label}
                to={n.to} hash={n.hash}
                activeOptions={{ exact: true, includeHash: n.includeHash }}
                className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-border px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <span className="flex size-5 items-center justify-center bg-primary text-[10px] text-primary-foreground">→</span>
              Let's talk
            </Link>
          </div>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-3 border-t border-border px-3 py-2 sm:gap-6 md:hidden">
          {nav.map((n) => (
            <Link
              key={n.label}
              to={n.to} hash={n.hash}
              activeOptions={{ exact: true, includeHash: n.includeHash }}
              className="text-[10px] font-medium uppercase tracking-normal text-muted-foreground data-[status=active]:text-primary sm:text-[11px] sm:tracking-[0.2em]"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main key={pathname} className="page-slide">{children}</main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs uppercase tracking-widest text-muted-foreground">
          <span>© 2026 Naveen Kanth Munagala</span>
          <div className="flex gap-6">
            <a className="ink-link hover:text-primary" href="tel:+918331865517">+91 83318 65517</a>
            <a className="ink-link hover:text-primary" href="mailto:kanthnaveen21@gmail.com">Email</a>
            <a className="ink-link hover:text-primary" href="https://www.linkedin.com/in/naveen-m-307b6b1b7/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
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

export type Company = {
  name: string;
  role: string;
  intro: string;
  work: { title: string; detail: string }[];
  tools: string[];
  award?: string;
};

export const companies: Company[] = [
  {
    name: "Clover Infotech",
    role: "Senior Software Engineer",
    intro:
      "Reporting owner for SSRS and Power BI — building, securing and automating the reports business teams run on, and moving legacy SAP reporting across to them.",
    work: [
      {
        title: "SAP to SSRS & Power BI migration",
        detail:
          "Redevelop SAP reports in SSRS and Power BI, with full data validation and output reconciliation so migrated numbers tie back to the originals before cutover.",
      },
      {
        title: "SSRS & Power BI report development",
        detail:
          "Develop, enhance and maintain reports against business requirements and user specifications — customising parameters, datasets, filters and SQL queries so each team gets a dynamic, relevant view.",
      },
      {
        title: "Access control & Row-Level Security",
        detail:
          "Manage user access to SSRS reports and folders across teams by permission, and implement and maintain Row-Level Security in Power BI so every role sees only the data it owns.",
      },
      {
        title: "Automated report delivery",
        detail:
          "Configure and modify SSRS email subscriptions for scheduled stakeholder delivery, then monitor and troubleshoot them so reports arrive on time and accurate.",
      },
      {
        title: "Validation & issue resolution",
        detail:
          "Validate report outputs across environments for accuracy and consistency, troubleshoot access, data-accuracy, subscription and execution issues, and partner with business users and technical teams to close reporting gaps within agreed timelines.",
      },
    ],
    tools: ["Power BI", "MS SQL", "SSRS", "Snowflake", "Excel"],
  },
  {
    name: "PhysicsWallah",
    role: "Associate · Centre Analytics",
    intro:
      "Analyst for four Vidyapeeth education centres, turning enrolment, revenue and attendance data into decisions centre teams could act on.",
    work: [
      {
        title: "Centre KPI dashboards",
        detail:
          "Developed and maintained Power BI dashboards that converted raw centre data into insight for strategic decisions on student enrolments, revenue collection and attendance.",
      },
      {
        title: "Excel & Google Sheets MIS",
        detail:
          "Built advanced spreadsheet reports tracking the same KPIs day to day, improving visibility into business performance between dashboard refreshes.",
      },
      {
        title: "Data preparation with Python",
        detail:
          "Imported data from SQL databases, Excel and CSV files with accuracy and completeness checks, then cleaned, transformed and analysed it using Pandas — improving accuracy and reducing turnaround time.",
      },
      {
        title: "Salesforce productivity analysis",
        detail:
          "Analysed Salesforce data to evaluate counsellor and marketing team productivity, providing insights used to improve performance.",
      },
      {
        title: "Process improvement",
        detail:
          "Partnered with stakeholders to gather requirements and deliver customised reporting, while identifying automation, standardisation and optimisation opportunities that streamlined operations.",
      },
    ],
    tools: ["Power BI", "MS SQL", "Excel", "Google Sheets", "Pandas", "Salesforce"],
  },
  {
    name: "Cognizant Technology Solutions",
    role: "Process Executive · Production & Quality BI",
    intro:
      "BI support for production, quality and management teams — dashboards, ETL pipelines and the business reviews leadership runs on.",
    work: [
      {
        title: "Power BI & Looker Studio dashboards",
        detail:
          "Developed interactive dashboards aligned to business KPIs for production, quality and management audiences, with combo, pie and bar charts, time-series analysis and synced slicers for effective data storytelling.",
      },
      {
        title: "DAX & custom metrics",
        detail:
          "Designed DAX queries, calculated fields and custom metrics that converted raw operational data into actionable insights.",
      },
      {
        title: "SQL & MIS reporting",
        detail:
          "Wrote SQL queries using INNER and LEFT joins, CTEs and reusable views to extract, transform and validate data feeding MIS reporting and dashboards.",
      },
      {
        title: "SSIS ETL & scheduled refresh",
        detail:
          "Supported development of SSIS packages extracting, transforming and loading multi-source data into SQL Server, with Row-Level Security and Power BI Gateway scheduled refreshes keeping published dashboards secure and current.",
      },
      {
        title: "Business reviews & scorecards",
        detail:
          "Prepared monthly, quarterly and yearly business reviews plus executive summaries highlighting KPIs and trends, and maintained team performance scorecards tracking productivity, quality and operational KPIs.",
      },
    ],
    tools: ["Power BI", "Looker Studio", "MS SQL", "Excel", "Google Sheets", "SSIS"],
    award:
      "Recognised with an Excellent Performance award for delivering innovative dashboards that supported production, quality and secondary metrics.",
  },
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

function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      // storage unavailable — theme just won't persist
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      title={light ? "Switch to dark mode" : "Switch to light mode"}
      className="inline-flex size-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </button>
  );
}
