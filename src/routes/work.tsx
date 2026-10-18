import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle, projects, head } from "@/components/site-shell";

export const Route = createFileRoute("/work")({
  head: () => head("Work — Naveen Kanth", "BI projects: SAP to SSRS migration, Power BI KPI dashboards, SSIS ETL and MIS reporting."),
  component: Work,
});

function Work() {
  return (
    <SiteShell>
      <PageTitle eyebrow="Selected projects" title={<>Work, <span className="text-primary">in detail</span></>} />
      <div className="mx-auto max-w-6xl px-6 pb-20">
        {projects.map((p, i) => (
          <article key={p.title} className="border-b border-border py-10">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-xl text-primary">0{i + 1}</span>
              <span className="text-sm uppercase tracking-widest text-muted-foreground">{p.year}</span>
            </div>
            <h2 className="mt-3 font-display text-5xl tracking-wide text-foreground">{p.title}</h2>
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
              <div><dt className="text-xs uppercase tracking-widest text-muted-foreground">Role</dt><dd className="mt-1">{p.role}</dd></div>
              <div className="sm:col-span-2"><dt className="text-xs uppercase tracking-widest text-muted-foreground">Stack</dt><dd className="mt-1">{p.stack}</dd></div>
            </dl>
            <p className="mt-6 leading-relaxed text-muted-foreground">{p.outcome}</p>
          </article>
        ))}
      </div>
    </SiteShell>
  );
}
