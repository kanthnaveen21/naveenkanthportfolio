const skillGroups = [
  ["Database & programming", "MS SQL · T-SQL"],
  ["Data visualisation", "Power BI · Looker Studio"],
  ["ETL & integration", "SSIS · Power Query"],
  ["Data modelling", "Star & snowflake schemas · Fact & dimension tables"],
  ["Reporting", "SSRS · Report Builder"],
  ["Excel & Google Sheets", "Pivot tables · VLOOKUP · XLOOKUP · SUMIFS · COUNTIFS"],
] as const;

const experience = [
  {
    company: "Clover Infotech",
    role: "Senior Software Engineer",
    detail: "SSRS and Power BI report development, SAP report migration, access management, Row-Level Security and automated report delivery.",
    tools: "Power BI · MS SQL · Excel · SSRS",
  },
  {
    company: "PhysicsWallah",
    role: "Associate",
    detail: "Analytics for four Vidyapeeth centres. Enrolment, revenue and attendance reporting, Python data preparation and Salesforce productivity analysis.",
    tools: "Power BI · MS SQL · Excel · Google Sheets · Pandas",
  },
  {
    company: "Cognizant Technology Solutions",
    role: "PE – AR HW Annotation & Tech",
    detail: "Power BI and Looker Studio dashboards, DAX metrics, SQL queries, SSIS pipelines, scheduled refreshes and business review scorecards.",
    tools: "Power BI · Looker Studio · MS SQL · Excel · SSIS",
  },
] as const;

export function ResumePreview({ page, direction }: { page: number; direction: "l" | "r" }) {
  return (
    <article
      key={page}
      aria-label={`Résumé preview — page ${page + 1}`}
      className={`flex min-h-[610px] flex-col bg-card p-6 text-card-foreground motion-reduce:animate-none ${direction === "r" ? "anim-slide-r" : "anim-slide-l"}`}
    >
      <header className="border-b border-primary/40 pb-5">
        <div className="mb-4 flex items-center justify-between text-[10px] font-medium uppercase text-muted-foreground">
          <span>Curriculum vitae</span><span className="text-primary">0{page + 1} / 02</span>
        </div>
        <h2 className="font-display text-4xl leading-none">Naveen Kanth<br /><span className="text-primary">Munagala</span></h2>
        <p className="mt-2 text-xs font-medium text-muted-foreground">SSRS & BI Developer</p>
        <p className="mt-3 break-all text-[11px] text-muted-foreground">kanthnaveen21@gmail.com</p>
        <p className="mt-1 text-[11px] text-muted-foreground">+91 83318 65517</p>
      </header>

      {page === 0 ? (
        <div className="flex-1 space-y-5 pt-5">
          <section>
            <h3 className="mb-2 font-display text-xl text-primary">Professional summary</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">Around 4 years of experience in SQL Server and Power BI, specialising in interactive dashboards, data modelling and ETL workflows. Transforming complex data into actionable insights.</p>
          </section>
          <section>
            <h3 className="mb-3 font-display text-xl text-primary">Technical skills</h3>
            <dl className="space-y-3">
              {skillGroups.map(([label, value]) => <div key={label}>
                <dt className="text-[11px] font-semibold">{label}</dt>
                <dd className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{value}</dd>
              </div>)}
            </dl>
          </section>
          <section className="border-t border-border pt-4">
            <h3 className="mb-2 font-display text-xl text-primary">Education</h3>
            <p className="text-xs font-medium">Bachelor of Technology</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">KKR & KSR Institute of Technology and Sciences<br />2022 · CGPA 7.21</p>
          </section>
        </div>
      ) : (
        <div className="flex-1 pt-5">
          <h3 className="mb-4 font-display text-xl text-primary">Professional experience</h3>
          <div className="space-y-5">
            {experience.map(job => <section key={job.company} className="border-l-2 border-primary/40 pl-3">
              <h4 className="text-sm font-semibold leading-snug">{job.company}</h4>
              <p className="mt-1 text-[11px] font-medium text-primary">{job.role}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{job.detail}</p>
              <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">{job.tools}</p>
            </section>)}
          </div>
          <section className="mt-5 border-t border-border pt-4">
            <h3 className="mb-2 font-display text-xl text-primary">Recognition</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">Excellent Performance award for innovative dashboards supporting production, quality and secondary metrics.</p>
          </section>
        </div>
      )}
      <footer className="mt-5 flex items-center justify-between border-t border-border pt-3 text-[10px] uppercase text-muted-foreground">
        <span>Naveen Kanth</span><span>{page === 0 ? "Profile & skills" : "Experience"}</span>
      </footer>
    </article>
  );
}