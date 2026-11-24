import { AboutSection } from "@/components/about-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { SkillsSection } from "@/components/skills-section";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { WelcomeScreen } from "@/components/welcome-screen";
import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, head } from "@/components/site-shell";
import photo from "@/assets/naveen.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => head("Naveen Kanth — SSRS & Power BI Developer", "Portfolio of Naveen Kanth Munagala, senior software engineer specialising in SQL Server, SSRS, SSIS and Power BI."),
  component: Index,
});

function Index() {
  const [showWelcome, setShowWelcome] = useState(true);

  const enterPortfolio = (section: string) => {
    setShowWelcome(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(section);
      if (section === "home" || !el) window.scrollTo({ top: 0, behavior: "instant" });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <>
    {showWelcome && <WelcomeScreen onEnter={enterPortfolio} />}
    <SiteShell>
      <section id="home" aria-label="Home" className="portfolio-section portfolio-home photo-hero photo-surface">
        <img src={photo.url} alt="Portrait of Naveen Kanth" className="hero-photo" />
        <div className="anim-slide-l relative max-w-xl">
          <p className="text-base font-semibold sm:text-lg uppercase text-primary">BI Developer · SSRS & Power BI</p>
          <h1 className="mt-6 font-display uppercase">Data that<br />turns visitors<br />into decisions</h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">I build Power BI dashboards and SSRS reports teams rely on daily. Scroll on to see the work behind them.</p>
          <Button asChild className="mt-8 h-12 rounded-full px-7 font-semibold"><a href="#contact">Hire me now</a></Button>
        </div>
        <p className="absolute bottom-6 right-8 font-display text-2xl text-foreground">NAVEEN KANTH.</p>
      </section>

      <SkillsSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </SiteShell>
    </>
  );
}
