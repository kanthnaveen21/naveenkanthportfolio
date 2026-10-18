import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle, head } from "@/components/site-shell";

export const Route = createFileRoute("/about")({
  head: () => head("About — Naveen Kanth", "About Naveen Kanth Munagala, SSRS and Power BI developer turning data into insight."),
  component: About,
});

function About() {
  return (
    <SiteShell>
      <PageTitle eyebrow="About" title={<>Hello, I'm <span className="italic">Naveen Kanth</span></>} />
      <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
        <p className="font-serif text-3xl leading-snug text-primary">I transform complex data into actionable insight.</p>
        <p>I'm a Senior Software Engineer and BI developer with around 4 years of experience in SQL Server and Power BI, specialising in interactive dashboards, data modelling and ETL workflows.</p>
        <p>From SSIS pipelines into the warehouse, to SSRS reports delivered on schedule, to Power BI dashboards secured with Row-Level Security — I build reporting that stakeholders can trust.</p>
      </div>
      <div className="mt-14 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
        {[["Model", "Star & snowflake schemas with clean fact and dimension tables."], ["Integrate", "SSIS and Power Query pipelines from many sources."], ["Visualise", "KPI dashboards and reports that drive decisions."]].map(([t, d]) => (
          <div key={t}>
            <h2 className="font-serif text-2xl italic text-primary">{t}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </SiteShell>
  );
}
