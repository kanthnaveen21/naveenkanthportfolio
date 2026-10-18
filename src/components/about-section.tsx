import { PageTitle } from "@/components/site-shell";
import page1 from "@/assets/resume-page-1.png.asset.json";

export function AboutSection() {
  return (
    <section id="about" aria-label="About" className="portfolio-section border-t border-border">
      <PageTitle eyebrow="About" title={<>Hello, I'm <span className="text-primary">Naveen Kanth</span></>} />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p className="font-display text-4xl leading-tight tracking-wide text-foreground">I transform complex data into actionable insight.</p>
          <p>I'm a Senior Software Engineer and BI developer with around 4 years of experience in SQL Server and Power BI, specialising in interactive dashboards, data modelling and ETL workflows.</p>
          <p>From SSIS pipelines into the warehouse, to SSRS reports delivered on schedule, to Power BI dashboards secured with Row-Level Security — I build reporting that stakeholders can trust.</p>
          <div className="grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
            {[["Model", "Star & snowflake schemas with clean fact and dimension tables."], ["Integrate", "SSIS and Power Query pipelines from many sources."], ["Visualise", "KPI dashboards and reports that drive decisions."]].map(([t, d]) => (
              <div key={t}>
                <h2 className="font-display text-3xl tracking-wide text-primary">{t}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="self-start">
          <p className="mb-3 text-xs uppercase tracking-widest text-primary">My résumé</p>
          <div className="overflow-hidden rounded-2xl border border-border">
            <img src={page1.url} alt="Résumé of Naveen Kanth Munagala" loading="lazy" className="w-full bg-card object-contain" draggable={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
