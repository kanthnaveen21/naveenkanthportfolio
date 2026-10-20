import { PageTitle } from "@/components/site-shell";

export function AboutSection() {
  return (
    <section id="about" aria-label="About" className="portfolio-section border-t border-border">
      <PageTitle eyebrow="About" title={<>Hello, I'm <span className="text-primary">Naveen Kanth</span></>} />
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p className="font-display text-4xl leading-tight tracking-wide text-foreground">I transform complex data into actionable insight.</p>
          <p>I'm Naveen Kanth Munagala, a BI Developer specializing in SSRS and Power BI, currently working as a Senior Software Engineer at Clover Infotech.</p>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              ["🧠", "Knowledge Highlights", ["Built interactive dashboards and paginated reports using Power BI, SSRS, SQL Server, and SSIS.", "Skilled in DAX, Power Query, data modelling, and KPI reporting that teams use every day."]],
              ["🎯", "Goal", ["Turning complex data into clear, reliable insights.", "Making reporting accurate, automated, and easy for everyone to trust."]],
              ["🔍", "Seeking", ["Opportunities to build larger Power BI and SSRS solutions and take on more ownership of reporting and ETL.", "A role in a team that values data accuracy and clear business impact."]],
              ["💡", "Belief", ["Good reporting is more than visuals. It's about understanding the business question behind the data.", "Accurate numbers, clear communication with stakeholders, and automation that saves manual effort are what make a report useful."]],
            ].map(([icon, title, lines]) => (
              <div key={title as string} className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary">
                <h3 className="flex items-center gap-2 font-display text-2xl tracking-wide text-foreground">
                  <span aria-hidden="true">{icon as string}</span>{title as string}
                </h3>
                <div className="mt-3 space-y-2 text-base">
                  {(lines as string[]).map((l) => <p key={l}>{l}</p>)}
                </div>
              </div>
            ))}
          </div>
          <div className="grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
            {[["Model", "Star & snowflake schemas with clean fact and dimension tables."], ["Integrate", "SSIS and Power Query pipelines from many sources."], ["Visualise", "KPI dashboards and reports that drive decisions."]].map(([t, d]) => (
              <div key={t}>
                <h2 className="font-display text-3xl tracking-wide text-primary">{t}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
