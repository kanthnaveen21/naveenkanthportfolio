import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, projects, head } from "@/components/site-shell";

export const Route = createFileRoute("/")({
  head: () => head("Naveen — Senior Software Engineer", "Portfolio of Naveen, a senior software engineer building scalable systems and thoughtful products."),
  component: Index,
});

function Index() {
  return (
    <SiteShell>
      <section className="border-b border-border pb-14">
        <h1 className="font-serif text-5xl leading-[1.05] text-primary lg:text-7xl">
          Engineering software that is <span className="italic">quietly</span> excellent.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
          10+ years building payment systems, developer platforms and product interfaces. I care about clear architecture, strong teams and code that ages well.
        </p>
      </section>
      <section className="py-14">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="font-serif text-3xl text-primary">Selected work</h2>
          <Link to="/work" className="ink-link text-sm text-muted-foreground hover:text-primary">All projects →</Link>
        </div>
        {projects.slice(0, 3).map((p) => (
          <article key={p.title} className="grid gap-2 border-t border-border py-6 sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-serif text-2xl text-primary">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.stack}</p>
            </div>
            <span className="font-serif text-lg italic text-muted-foreground">{p.year}</span>
          </article>
        ))}
      </section>
      <section className="grid grid-cols-3 gap-6 border-t border-border pt-10">
        {[["10+", "Years"], ["40+", "Systems shipped"], ["25", "Engineers mentored"]].map(([n, l]) => (
          <div key={l}>
            <p className="font-serif text-5xl text-primary">{n}</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{l}</p>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}
