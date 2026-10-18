import { AboutSection } from "@/components/about-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { SkillsSection } from "@/components/skills-section";
import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, head } from "@/components/site-shell";
import photo from "@/assets/naveen.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => head("Naveen Kanth — SSRS & Power BI Developer", "Portfolio of Naveen Kanth Munagala, senior software engineer specialising in SQL Server, SSRS, SSIS and Power BI."),
  component: Index,
});

function Index() {
  return (
    <SiteShell>
      <section id="home" aria-label="Home" className="portfolio-section relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-0 pt-16 lg:grid-cols-2 lg:pt-24">
          <div className="anim-slide-l pb-16">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              <span className="inline-block size-1.5 bg-primary" /> BI Developer · SSRS & Power BI
            </p>
            <h1 className="mt-6 font-display text-7xl leading-[0.9] tracking-wide text-foreground lg:text-8xl">
              Data that<br />
              <span className="text-muted-foreground/60">turns visitors</span><br />
              <span className="text-muted-foreground/60">into </span>decisions
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              I build Power BI dashboards and SSRS reports teams rely on daily. Scroll on to see the work behind them.
            </p>
            <Button asChild className="mt-10 h-auto px-8 py-4 text-sm font-semibold uppercase">
              <a href="#contact">Hire me now</a>
            </Button>
          </div>
          <div className="anim-slide-r relative flex justify-center lg:justify-end" style={{ animationDelay: "0.15s" }}>
            <div className="hero-glow absolute inset-0 -z-0" aria-hidden />
            <img
              src={photo.url}
              alt="Portrait of Naveen Kanth"
              className="relative w-full max-w-md rounded-t-full object-cover"
            />
          </div>
        </div>
        <p className="anim-slide-b pointer-events-none select-none whitespace-nowrap px-6 text-center font-display text-6xl sm:text-8xl leading-[0.8] tracking-wide text-foreground/95 lg:text-[11rem]" style={{ animationDelay: "0.3s" }}>
          NAVEEN <span className="text-primary">KANTH</span>
        </p>
      </section>

      <SkillsSection />
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-16">
          {[["4", "Years in BI"], ["3", "Companies"], ["2025", "Excellence award"]].map(([n, l], i) => (
            <div key={l} className="anim-slide-b" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
              <p className="font-display text-6xl text-primary lg:text-7xl">{n}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </SiteShell>
  );
}
