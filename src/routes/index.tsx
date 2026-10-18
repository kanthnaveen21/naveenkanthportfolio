import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, projects, head } from "@/components/site-shell";
import photo from "@/assets/naveen.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => head("Naveen Kanth — SSRS & Power BI Developer", "Portfolio of Naveen Kanth Munagala, senior software engineer specialising in SQL Server, SSRS, SSIS and Power BI."),
  component: Index,
});

function Index() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-0 pt-16 lg:grid-cols-2 lg:pt-24">
          <div className="pb-16">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              <span className="inline-block size-1.5 bg-primary" /> BI Developer · SSRS & Power BI
            </p>
            <h1 className="mt-6 font-display text-7xl leading-[0.9] tracking-wide text-foreground lg:text-8xl">
              Data that<br />
              <span className="text-muted-foreground/60">turns visitors</span><br />
              <span className="text-muted-foreground/60">into </span>decisions
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              Around 4 years in SQL Server and Power BI — interactive dashboards, data modelling, ETL workflows and KPI reporting that teams actually use.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:scale-105"
            >
              Hire me now
            </Link>
          </div>
          <div className="relative flex justify-center lg:justify-end">
            <div className="hero-glow absolute inset-0 -z-0" aria-hidden />
            <img
              src={photo.url}
              alt="Portrait of Naveen Kanth"
              className="relative w-full max-w-md rounded-t-full object-cover"
            />
          </div>
        </div>
        <p className="pointer-events-none select-none whitespace-nowrap px-6 text-center font-display text-[18vw] leading-[0.8] tracking-wide text-foreground/95 lg:text-[11rem]">
          NAVEEN <span className="text-primary">KANTH</span>
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-baseline justify-between">
          <h2 className="font-display text-5xl tracking-wide text-foreground">Selected work</h2>
          <Link to="/work" className="ink-link text-sm uppercase tracking-widest text-muted-foreground hover:text-primary">All projects →</Link>
        </div>
        {projects.slice(0, 3).map((p, i) => (
          <article key={p.title} className="group grid gap-2 border-t border-border py-8 sm:grid-cols-[auto_1fr_auto] sm:items-baseline sm:gap-8">
            <span className="font-display text-xl text-primary">0{i + 1}</span>
            <div>
              <h3 className="font-display text-4xl tracking-wide text-foreground transition-colors group-hover:text-primary">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.stack}</p>
            </div>
            <span className="text-sm uppercase tracking-widest text-muted-foreground">{p.year}</span>
          </article>
        ))}
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-16">
          {[["4", "Years in BI"], ["3", "Companies"], ["2025", "Excellence award"]].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-6xl text-primary lg:text-7xl">{n}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
