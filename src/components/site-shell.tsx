import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp, Briefcase, FolderOpen, House, Linkedin, Mail, Menu, Moon, Sparkles, Sun, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolioSections, type PortfolioSectionId } from "@/lib/portfolio-navigation";

export function SiteShell({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<PortfolioSectionId>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const elements = portfolioSections.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    const update = () => {
      setShowTop(window.scrollY > 400);
      const marker = Math.max(100, window.innerHeight * 0.4);
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atBottom ? elements.at(-1) : [...elements].reverse().find(element => element.getBoundingClientRect().top <= marker);
      const id = current?.id;
      const section = portfolioSections.find(section => section.id === id);
      setActive(section?.id ?? "home");
    };
    const observer = new IntersectionObserver(update, {
      rootMargin: "-88px 0px -65% 0px", threshold: [0, 0.01, 1],
    });
    elements.forEach(element => observer.observe(element));
    // Scroll also handles section gaps and very tall sections between observer events.
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const query = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (query.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close);
    query.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", close);
      query.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const links = portfolioSections.map(section => (
    <Button asChild key={section.id} variant="ghost"
      className={`h-auto justify-start rounded-none px-2 py-3 text-xs font-medium uppercase hover:bg-muted ${active === section.id ? "text-primary" : "text-muted-foreground"}`}>
      <a href={`#${section.id}`} aria-current={active === section.id ? "location" : undefined}
        onClick={() => setMenuOpen(false)}>{section.label}</a>
    </Button>
  ));

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Button asChild variant="link" className="h-auto shrink-0 p-0 font-display text-3xl text-foreground hover:no-underline">
            <a href="#home" onClick={() => setMenuOpen(false)} aria-label="Naveen Kanth — Home">NAVEEN<span className="text-primary">KANTH</span></a>
          </Button>
          <div className="flex items-center gap-2">
            <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:flex">{links}</nav>
            <ThemeToggle />
            <Button variant="outline" size="icon" className="lg:hidden" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(open => !open)}>
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute inset-x-0 top-full grid border-b border-border bg-background px-4 py-3 lg:hidden">{links}</nav>}
      </header>
      <main>{children}</main>
      <nav aria-label="Quick section navigation" className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {portfolioSections.map((s) => {
          const Icon = { home: House, skills: Sparkles, about: User, experience: Briefcase, projects: FolderOpen, contact: Mail }[s.id];
          const on = active === s.id;
          return (
            <a key={s.id} href={`#${s.id}`} title={s.label} aria-label={s.label} aria-current={on ? "true" : undefined}
              className={`group relative grid size-11 place-items-center rounded-full border shadow-lg transition-all hover:-translate-x-1 hover:border-primary hover:text-primary ${on ? "border-primary bg-primary text-primary-foreground hover:text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>
              <Icon className="size-5" aria-hidden="true" />
              <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-card px-2 py-1 text-xs uppercase tracking-widest text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100">{s.label}</span>
            </a>
          );
        })}
        <a href="https://www.linkedin.com/in/naveen-m-307b6b1b7/" target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn (opens in a new tab)"
          className="group relative grid size-11 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-lg transition-all hover:-translate-x-1 hover:border-primary hover:text-primary">
          <Linkedin className="size-5" aria-hidden="true" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-card px-2 py-1 text-xs uppercase tracking-widest text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100">LinkedIn</span>
        </a>
      </nav>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs uppercase tracking-widest text-muted-foreground">
          <span>© 2026 Naveen Kanth Munagala</span>
          <div className="flex flex-wrap gap-6">
            <a className="ink-link hover:text-primary" href="tel:+918331865517">+91 83318 65517</a>
            <a className="ink-link hover:text-primary" href="mailto:kanthnaveen21@gmail.com">Email</a>
            <a className="ink-link hover:text-primary" href="https://www.linkedin.com/in/naveen-m-307b6b1b7/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
      {showTop && <Button asChild size="icon" className="fixed bottom-6 right-4 z-30 size-11" title="Back to top">
        <a href="#home" aria-label="Back to top"><ArrowUp /></a>
      </Button>}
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
    <Button
      variant="outline" size="icon"
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      title={light ? "Switch to dark mode" : "Switch to light mode"}
      className="inline-flex size-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </Button>
  );
}
