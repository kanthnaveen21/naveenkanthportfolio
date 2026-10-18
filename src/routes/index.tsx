import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, head } from "@/components/site-shell";
import photo from "@/assets/naveen.jpg.asset.json";
import sql from "@/assets/skills/sql.png";
import ssrs from "@/assets/skills/ssrs.png";
import powerbi from "@/assets/skills/powerbi.png";
import ssis from "@/assets/skills/ssis.png";
import looker from "@/assets/skills/looker.png";
import modelling from "@/assets/skills/modelling.png";
import excel from "@/assets/skills/excel.png";
import sap from "@/assets/skills/sap.png";
import { ProjectShowcase } from "@/components/project-showcase";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const skills = [
  { name: "MS SQL / T-SQL", desc: "Queries, stored procedures, tuning", img: sql },
  { name: "SSRS", desc: "Paginated & operational reports", img: ssrs },
  { name: "Power BI", desc: "Interactive dashboards, DAX", img: powerbi },
  { name: "SSIS", desc: "ETL pipelines from multiple sources", img: ssis },
  { name: "Looker Studio", desc: "Google-based reporting", img: looker },
  { name: "Data Modelling", desc: "Star schemas, relationships", img: modelling },
  { name: "Excel / Sheets", desc: "MIS reports, pivots", img: excel },
  { name: "SAP Migration", desc: "Moving reports to SSRS & Power BI", img: sap },
];

export const Route = createFileRoute("/")({
  head: () => head("Naveen Kanth — SSRS & Power BI Developer", "Portfolio of Naveen Kanth Munagala, senior software engineer specialising in SQL Server, SSRS, SSIS and Power BI."),
  component: Index,
});

function Index() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-0 pt-16 lg:grid-cols-2 lg:pt-24">
          <div className="pb-16">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              <span className="inline-block size-1.5 bg-primary" /> BI Developer · SSRS & Power BI
            </p>
            <h1 className="mt-6 font-display text-7xl leading-[0.9] tracking-wide text-foreground lg:text-8xl">
              Data that<br />
              <span className="text-muted-foreground/60">turns visitors</span><br />
              <span className="text-muted-foreground/60">into </span>decisions
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              I build Power BI dashboards and SSRS reports teams rely on daily. Scroll on to see the work behind them.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:scale-105"
            >
              Hire me now
            </Link>
          </div>
          <div className="relative flex justify-center lg:justify-end">
            <div className="hero-glow absolute inset-0 -z-0" aria-hidden />
            <img
              src={photo.url}
              alt="Portrait of Naveen Kanth"
              className="relative w-full max-w-md rounded-t-full object-cover"
            />
          </div>
        </div>
        <p className="pointer-events-none select-none whitespace-nowrap px-6 text-center font-display text-[18vw] leading-[0.8] tracking-wide text-foreground/95 lg:text-[11rem]">
          NAVEEN <span className="text-primary">KANTH</span>
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
          <span className="inline-block size-1.5 bg-primary" /> What I work with
        </p>
        <h2 className="mt-4 mb-10 font-display text-6xl tracking-wide text-foreground">Skills</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {skills.map((s) => (
            <article key={s.name} className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[0_10px_40px_-10px_var(--primary)]">
              <img src={s.img} alt="" loading="lazy" width={400} height={400} className="size-20 object-contain" />
              <h3 className="mt-5 font-display text-2xl tracking-wide text-foreground group-hover:text-primary">{s.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-primary"><span className="inline-block size-1.5 bg-primary" /> What I've built</p>
          <div className="mt-4 mb-10 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-6xl text-foreground">Projects</h2>
            <Button asChild variant="outline"><Link to="/projects">View project & files<ArrowUpRight /></Link></Button>
          </div>
          <ProjectShowcase />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-16">
          {[["4", "Years in BI"], ["3", "Companies"], ["2025", "Excellence award"]].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-6xl text-primary lg:text-7xl">{n}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
