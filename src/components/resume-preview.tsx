const skillSections = [
  {
    title: "Microsoft SQL Server Management Studio",
    bullets: [
      "Apply strong SQL skills with working knowledge of T-SQL.",
      "Create database objects, including tables and views, to meet business requirements.",
      "Enforce data integrity with NOT NULL, CHECK, DEFAULT, UNIQUE, primary key, and foreign key constraints.",
      "Implement CTEs, temporary tables, table variables, and string functions to simplify complex query logic.",
      "Combine datasets using UNION, UNION ALL, EXCEPT, and INTERSECT set operators.",
      "Write multi-table queries using INNER, LEFT, and other join types.",
      "Apply aggregate (SUM, MIN, MAX, COUNT, AVG), ranking (ROW_NUMBER, RANK, DENSE_RANK), NULL-handling (ISNULL, COALESCE), date, and string functions.",
    ],
  },
  {
    title: "SQL Server Integration Services (SSIS)",
    bullets: [
      "Design and schedule SSIS packages to integrate data from multiple sources into a data warehouse based on business logic.",
      "Develop ETL packages in SSIS to extract, transform, and load data across varied sources and destinations.",
      "Build packages using Data Flow Task, Execute SQL Task, Lookup, Slowly Changing Dimension (SCD), and Derived Column transformations.",
      "Use Foreach Loop and Sequence containers to process multiple source files.",
      "Deploy SSIS packages and projects and schedule automated runs.",
    ],
  },
  {
    title: "SQL Server Reporting Services (SSRS)",
    bullets: [
      "Design, develop, and deploy SSRS reports on SQL Server databases.",
      "Build Table, Matrix, Drill-down, Drill-through, Subreport, Parameterized, and Cascading reports.",
      "Deploy reports to Report Server using BIDS (Business Intelligence Development Studio).",
      "Configure and maintain SSRS email subscriptions and scheduled deliveries to automate report distribution to stakeholders.",
    ],
  },
  {
    title: "Power BI",
    bullets: [
      "Extract data from diverse sources into Power BI Desktop and apply transformations in Power Query Editor.",
      "Build relationships between datasets to support robust data models.",
      "Write DAX expressions for custom measures and calculations.",
      "Create interactive reports and dashboards in Power BI.",
      "Implement Row-Level Security (RLS) to control report access.",
      "Publish reports from Power BI Desktop to Power BI Service.",
      "Configure Power BI Gateways and scheduled refreshes to keep dashboards current.",
    ],
  },
] as const;

const technicalSkills = [
  ["Database & Programming", "MS SQL, T-SQL"],
  ["Data Visualization Tools", "Power BI, Looker Studio"],
  ["ETL & Data Integration", "SQL Server Integration Services (SSIS), Power Query"],
  ["Data Modeling", "Star Schema, Snowflake Schema, Fact & Dimension Tables"],
  ["Reporting Tools", "SQL Server Reporting Services (SSRS), Report Builder"],
  ["Advanced Excel/ Google Sheets", "Pivot Tables, VLOOKUP, XLOOKUP, Sumifs, Countifs, Query Functions"],
] as const;

const experience = [
  {
    company: "Clover Infotech Pvt. Ltd || Senior Software Engineer",
    dates: "Sep 2026 - Present",
    bullets: [
      "Develop, enhance, and maintain SSRS and Power BI reports to meet business requirements and user specifications.",
      "Manage user access to SSRS reports and folders across teams based on required permissions.",
      "Configure and modify SSRS email subscriptions to automate scheduled report delivery to stakeholders.",
      "Monitor and troubleshoot report subscriptions to ensure timely, accurate distribution.",
      "Migrate SAP reports to SSRS and Power BI, covering redevelopment, data validation, and output reconciliation.",
      "Implement and maintain Row-Level Security (RLS) in Power BI to manage report access by user role.",
      "Customize report parameters, datasets, filters, and SQL queries to support dynamic reporting needs.",
      "Troubleshoot issues related to report access, data accuracy, subscriptions, and execution.",
      "Collaborate with business users and technical teams to gather requirements, deliver enhancements, and resolve reporting issues within agreed timelines.",
      "Validate report outputs across environments to ensure accuracy, consistency, and alignment with business requirements.",
    ],
    tools: "Tools: Power BI, MS SQL, Excel, SSRS, Snow",
  },
  {
    company: "PW (PhysicsWallah) || Associate",
    dates: "June 2026 – Sep 2026",
    bullets: [
      "Served as analyst for four education centres (Vidyapeeth), optimizing operations and driving data-informed decisions.",
      "Imported data from SQL databases, Excel, and CSV files, ensuring accuracy and completeness for analysis.",
      "Cleaned, transformed, and analyzed data using Python (Pandas), improving accuracy and reducing turnaround time.",
      "Built and maintained advanced Excel and Google Sheets reports tracking KPIs such as student enrolments, revenue collection, and attendance, improving visibility into business performance.",
      "Developed and maintained Power BI dashboards that converted raw data into insights for strategic decisions.",
      "Analyzed Salesforce data to evaluate counsellor and marketing team productivity, providing insights to improve performance.",
      "Partnered with stakeholders to gather requirements and deliver customized reporting solutions.",
      "Drove process improvements by identifying opportunities for automation, standardization, and optimization, streamlining operations and increasing productivity.",
    ],
    tools: "Tools: Power BI, MS SQL, Excel, Google Sheets, Pandas",
  },
  {
    company: "Cognizant Technology Solutions || PE – AR HW Annotation & Tech",
    dates: "July 2023 – May 2026",
    bullets: [
      "Extracted data from SQL Server, Excel, and flat files.",
      "Developed interactive Power BI and Looker Studio dashboards aligned to business KPIs, supporting decisions for production, quality, and management teams.",
      "Designed DAX queries, calculated fields, and custom metrics that converted raw data into actionable insights.",
      "Built visualizations, including combo, pie, and bar charts, time-series analysis, and sync slicers, for effective data storytelling.",
      "Supported development of SSIS ETL packages to extract, transform, and load multi-source data into SQL Server.",
      "Wrote SQL queries using INNER/LEFT JOINs, CTEs, and reusable views to extract, transform, and validate data for MIS reporting and dashboards.",
      "Implemented Row-Level Security (RLS) and scheduled refreshes via Power BI Gateway for secure, up-to-date reporting.",
      "Published dashboards to Power BI Service for organization-wide access.",
      "Delivered client-specific operational reports in Excel and Power BI aligned with project goals.",
      "Collaborated with stakeholders to gather requirements and deliver scalable, automated BI solutions in Power BI.",
      "Prepared Monthly, Quarterly, and Yearly Business Reviews (MBR, QBR, YBR) and executive summary presentations highlighting KPIs, performance trends, and actionable insights for leadership.",
      "Developed and maintained team performance scorecards tracking productivity, quality, and operational KPIs to drive data-informed improvement.",
    ],
    tools: "Tools: Power BI, Looker Studio, MS SQL, Excel, Google Sheets, SSIS",
  },
] as const;

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="columns-2 gap-4 text-[10px] leading-snug text-muted-foreground">
      {items.map((b) => (
        <li key={b.slice(0, 40)} className="mb-1.5 break-inside-avoid pl-3 -indent-3">
          <span aria-hidden="true" className="text-primary">• </span>{b}
        </li>
      ))}
    </ul>
  );
}

export function ResumePreview({ page, direction }: { page: number; direction: "l" | "r" }) {
  return (
    <article
      key={page}
      aria-label={`Résumé preview — page ${page + 1}`}
      className={`flex min-h-[610px] flex-col bg-card p-5 text-card-foreground motion-reduce:animate-none ${direction === "r" ? "anim-slide-r" : "anim-slide-l"}`}
    >
      <header className="border-b border-primary/40 pb-4">
        <div className="mb-3 flex items-center justify-between text-[9px] font-medium uppercase tracking-widest text-muted-foreground">
          <span>Curriculum vitae</span><span className="text-primary">0{page + 1} / 02</span>
        </div>
        <h2 className="font-display text-3xl leading-none tracking-wide">Naveen Kanth <span className="text-primary">Munagala</span></h2>
        <p className="mt-2 break-all text-[10px] text-muted-foreground">Mobile: 8331865517 || Email: kanthnaveen21@gmail.com</p>
      </header>

      {page === 0 ? (
        <div className="flex-1 space-y-4 pt-4">
          <section>
            <h3 className="mb-1.5 font-display text-base uppercase tracking-wider text-primary">Professional Summary</h3>
            <p className="text-[10px] leading-snug text-muted-foreground">
              SSRS and BI Developer professional Around 4 years of experience in SQL Server and Power BI, specializing in
              interactive dashboards, data modelling, and ETL workflows. Transform complex data into actionable insights
              through data visualization, KPI reporting, and business intelligence solutions.
            </p>
          </section>

          {skillSections.map((s) => (
            <section key={s.title}>
              <h3 className="mb-1.5 font-display text-sm uppercase tracking-wider text-primary">{s.title}</h3>
              <Bullets items={s.bullets} />
            </section>
          ))}

          <section className="border-t border-border pt-3">
            <h3 className="mb-2 font-display text-base uppercase tracking-wider text-primary">Technical Skills</h3>
            <dl className="space-y-1.5">
              {technicalSkills.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[2fr_3fr] gap-2 text-[10px] leading-snug">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-muted-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="border-t border-border pt-3">
            <h3 className="mb-1.5 font-display text-base uppercase tracking-wider text-primary">Academic Background</h3>
            <p className="text-[10px] leading-snug text-muted-foreground">
              Bachelor of Technology (B.Tech), KKR & KSR Institute of Technology and Sciences, 2022 | CGPA: 7.21.
            </p>
          </section>
        </div>
      ) : (
        <div className="flex-1 pt-4">
          <h3 className="mb-3 font-display text-base uppercase tracking-wider text-primary">Professional Experience</h3>
          <div className="space-y-5">
            {experience.map((job) => (
              <section key={job.company} className="border-l-2 border-primary/40 pl-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h4 className="text-[10px] font-semibold leading-snug">{job.company}</h4>
                  <span className="text-[9px] font-medium uppercase tracking-wide text-primary">{job.dates}</span>
                </div>
                <div className="mt-1.5">
                  <Bullets items={job.bullets} />
                </div>
                <p className="mt-1.5 text-[9px] leading-snug text-muted-foreground">{job.tools}</p>
              </section>
            ))}
          </div>
          <section className="mt-5 border-t border-border pt-3">
            <h3 className="mb-1.5 font-display text-sm uppercase tracking-wider text-primary">Achievements & Awards</h3>
            <p className="text-[10px] leading-snug text-muted-foreground">
              Recognized for Excellent Performance – June 2025 for delivering innovative dashboards
              that supported production, quality, and secondary metrics.
            </p>
          </section>
        </div>
      )}

      <footer className="mt-4 flex items-center justify-between border-t border-border pt-2.5 text-[9px] uppercase tracking-widest text-muted-foreground">
        <span>Naveen Kanth</span><span>{page === 0 ? "Profile & skills" : "Experience"}</span>
      </footer>
    </article>
  );
}
