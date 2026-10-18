import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle, companies, head } from "@/components/site-shell";

export const Route = createFileRoute("/work")({
  head: () => head("Work — Naveen Kanth", "Company-wise detail of BI work at Clover Infotech, PhysicsWallah and Cognizant: SAP migration, Power BI dashboards, SSIS ETL and MIS reporting."),
  component: Work,
});

function Work() {
  return (
    <SiteShell>
      <PageTitle eyebrow="Company-wise work" title={<>Work, <span className="text-primary">in detail</span></>} />
      <div className="mx-auto max-w-6xl px-6 pb-20">
        {companies.map((c, i) => (
          <section key={c.name} className="border-b border-border py-14 last:border-b-0">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <span className="font-display text-xl text-primary">0{i + 1}</span>
              <h2 className="font-display text-5xl tracking-wide text-foreground lg:text-6xl">{c.name}</h2>
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">{c.role}</span>
            </div>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{c.intro}</p>

            <div className="mt-10 grid gap-x-12 gap-y-9 lg:grid-cols-2">
              {c.work.map((w, j) => (
                <article
                  key={w.title}
                  className={`border-l-2 border-border pl-5 transition-colors hover:border-primary${
                    j === c.work.length - 1 && c.work.length % 2 === 1 ? " lg:col-span-2" : ""
                  }`}
                >
                  <h3 className="font-display text-2xl tracking-wide text-foreground">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-2">
              {c.tools.map((t) => (
                <span key={t} className="rounded-full border border-border px-3 py-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>

            {c.award ? (
              <p className="mt-8 flex items-start gap-3 border border-primary/30 bg-primary/5 p-5 text-sm leading-relaxed text-foreground">
                <span className="mt-1 inline-block size-1.5 shrink-0 bg-primary" aria-hidden />
                {c.award}
              </p>
            ) : null}
          </section>
        ))}
      </div>
    </SiteShell>
  );
}
