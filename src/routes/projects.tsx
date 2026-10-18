import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle, head } from "@/components/site-shell";
import { ProjectShowcase } from "@/components/project-showcase";

export const Route = createFileRoute("/projects")({
  head: () => head("Projects — Naveen Kanth | Power BI Retail Analytics", "Explore Naveen Kanth's Walmart-style retail analytics project, dashboard screenshots and downloadable Power BI report and source files."),
  component: Projects,
});

function Projects() {
  return (
    <SiteShell>
      <PageTitle eyebrow="From data to insight" title="Projects" />
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <ProjectShowcase downloads />
        <div className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
          <div><h2 className="font-display text-2xl">Executive overview</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Sales, profit and performance trends across the retail business.</p></div>
          <div><h2 className="font-display text-2xl">Product details</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Category performance, product sales and top-performing products.</p></div>
          <div><h2 className="font-display text-2xl">Customer analytics</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Customer orders and purchasing behavior.</p></div>
        </div>
        <p className="mt-10 text-sm text-muted-foreground">Project package: Power BI report, seven source CSV files and project README.</p>
      </section>
    </SiteShell>
  );
}