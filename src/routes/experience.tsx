import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle, head } from "@/components/site-shell";

export const Route = createFileRoute("/experience")({
  head: () => head("Experience — Naveen Kanth", "Career timeline and technical skills of Naveen Kanth, SSRS and Power BI developer."),
  component: Experience,
});

const roles = [
  { period: "Sep 2026 — Now", title: "Senior Software Engineer", company: "Clover Infotech Pvt. Ltd", text: "Develop and maintain SSRS and Power BI reports, migrate SAP reports, manage report access and RLS, and automate email subscriptions for stakeholders.", tools: "Power BI, MS SQL, Excel, SSRS, Snowflake" },
  { period: "Jun 2026 — Sep 2026", title: "Associate", company: "PW (PhysicsWallah)", text: "Analyst for four Vidyapeeth education centres — KPI reports and Power BI dashboards for enrolments, revenue and attendance, plus Salesforce productivity analysis.", tools: "Power BI, MS SQL, Excel, Google Sheets, Pandas" },
  { period: "Jul 2023 — May 2026", title: "PE – AR HW Annotation & Tech", company: "Cognizant Technology Solutions", text: "Built Power BI and Looker Studio dashboards, DAX measures, SSIS ETL packages and SQL views for MIS reporting; prepared MBR, QBR and YBR reviews for leadership.", tools: "Power BI, Looker Studio, MS SQL, Excel, SSIS" },
];
const skills = {
  "Database": "MS SQL, T-SQL — CTEs, joins, window functions, constraints, views",
  "Reporting": "SSRS, Report Builder — drill-down, drill-through, parameterised & cascading reports",
  "Visualisation": "Power BI (DAX, RLS, Gateway, Service), Looker Studio",
  "ETL": "SSIS, Power Query",
  "Data modelling": "Star schema, Snowflake schema, fact & dimension tables",
  "Spreadsheets": "Advanced Excel & Google Sheets — pivots, XLOOKUP, SUMIFS, QUERY",
};

function Experience() {
  return (
    <SiteShell>
      <PageTitle eyebrow="Career" title={<>Four years of <span className="text-primary">data stories</span></>} />
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <ol>
          {roles.map((r) => (
            <li key={r.period} className="grid gap-2 border-b border-border py-8 sm:grid-cols-[200px_1fr]">
              <span className="text-sm uppercase tracking-widest text-primary">{r.period}</span>
              <div>
                <h2 className="font-display text-4xl tracking-wide text-foreground">{r.title}</h2>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">{r.company}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{r.text}</p>
                <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{r.tools}</p>
              </div>
            </li>
          ))}
        </ol>
        <h2 className="mt-16 font-display text-5xl tracking-wide text-foreground">Skills</h2>
        <dl className="mt-6">
          {Object.entries(skills).map(([k, v]) => (
            <div key={k} className="grid gap-1 border-t border-border py-4 sm:grid-cols-[200px_1fr]">
              <dt className="text-xs uppercase tracking-widest text-primary">{k}</dt>
              <dd className="text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-16 font-display text-5xl tracking-wide text-foreground">Education & awards</h2>
        <ul className="mt-6 space-y-4 border-t border-border pt-4 text-muted-foreground">
          <li>B.Tech — KKR & KSR Institute of Technology and Sciences, 2022 (CGPA 7.21)</li>
          <li>Recognised for Excellent Performance, June 2025 — Cognizant</li>
        </ul>
      </div>
    </SiteShell>
  );
}
