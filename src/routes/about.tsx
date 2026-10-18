import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle, head } from "@/components/site-shell";

export const Route = createFileRoute("/about")({
  head: () => head("About — Naveen", "Who Naveen is, how he works, and what he cares about as a senior software engineer."),
  component: About,
});

function About() {
  return (
    <SiteShell>
      <PageTitle eyebrow="About" title={<>Hello, I'm <span className="italic">Naveen</span></>} />
      <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
        <p className="font-serif text-3xl leading-snug text-primary">I build systems people can trust, and teams that enjoy building them.</p>
        <p>I'm a senior software engineer based in India, working across backend architecture, platform engineering and product frontends.</p>
        <p>My approach is simple: understand the problem deeply, choose boring technology where it counts, and write code the next engineer will thank you for.</p>
      </div>
      <div className="mt-14 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
        {[["Approach", "Clarity over cleverness. Measure, then optimise."], ["Leadership", "Mentoring, design reviews and calm incident response."], ["Off-screen", "Reading, long walks, and strong filter coffee."]].map(([t, d]) => (
          <div key={t}>
            <h2 className="font-serif text-2xl italic text-primary">{t}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </SiteShell>
  );
}
