import { AboutSection } from "@/components/about-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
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
      <section id="home" aria-label="Home" className="portfolio-section relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-0 pt-16 lg:grid-cols-2 lg:pt-24">
          <div className="anim-slide-l pb-16">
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
            <Button asChild className="mt-10 h-auto px-8 py-4 text-sm font-semibold uppercase">
              <a href="#contact">Hire me now</a>
            </Button>
          </div>
          <div className="anim-slide-r relative flex justify-center lg:justify-end" style={{ animationDelay: "0.15s" }}>
            <div className="hero-glow absolute inset-0 -z-0" aria-hidden />
            <img
              src={photo.url}
              alt="Portrait of Naveen Kanth"
              className="relative w-full max-w-md rounded-t-full object-cover"
            />
          </div>
        </div>
        <p className="anim-slide-b pointer-events-none select-none whitespace-nowrap px-6 text-center font-display text-6xl sm:text-8xl leading-[0.8] tracking-wide text-foreground/95 lg:text-[11rem]" style={{ animationDelay: "0.3s" }}>
          NAVEEN <span className="text-primary">KANTH</span>
        </p>
      </section>

      <section id="skills" aria-label="Skills" className="portfolio-section anim-slide-l mx-auto max-w-6xl px-6 py-20" style={{ animationDelay: "0.2s" }}>
        <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
          <span className="inline-block size-1.5 bg-primary" /> What I work with
        </p>
        <h2 className="mt-4 mb-10 font-display text-6xl tracking-wide text-foreground">Skills</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {skills.map((s, i) => (
            <article key={s.name} className="anim-slide-b group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[0_10px_40px_-10px_var(--primary)]" style={{ animationDelay: `${0.25 + i * 0.08}s` }}>
              <img src={s.img} alt="" loading="lazy" width={400} height={400} className="skill-icon size-20 object-contain" />
              <h3 className="mt-5 font-display text-2xl tracking-wide text-foreground group-hover:text-primary">{s.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-16">
          {[["4", "Years in BI"], ["3", "Companies"], ["2025", "Excellence award"]].map(([n, l], i) => (
            <div key={l} className="anim-slide-b" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
              <p className="font-display text-6xl text-primary lg:text-7xl">{n}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </SiteShell>
  );
}
