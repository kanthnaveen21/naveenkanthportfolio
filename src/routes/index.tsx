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
      <section id="home" aria-label="Home" className="portfolio-section portfolio-home hero-split">
        <div className="hero-panel">
          <svg className="hero-waves" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 120 C200 60 400 200 800 90" /><path d="M0 300 C250 220 450 380 800 260" /><path d="M0 480 C220 400 520 560 800 430" />
          </svg>
          <div className="anim-slide-l relative">
            <p className="hero-eyebrow text-base font-semibold uppercase text-primary sm:text-lg"><span aria-hidden="true" />BI Developer · SSRS & Power BI</p>
            <h1 className="hero-title mt-6">Data that turns visitors into decisions</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">I build Power BI dashboards and SSRS reports teams rely on daily. Scroll on to see the work behind them.</p>
            <div className="hero-pill">
              <span>Power BI</span><span>SSRS</span><span>SQL Server</span>
              <Button asChild className="hero-pill-cta h-14 rounded-full px-8 font-semibold"><a href="#contact">Hire me now</a></Button>
            </div>
          </div>
          <a href="#skills" className="hero-scroll text-sm text-muted-foreground">Scroll <span aria-hidden="true">↓</span></a>
          <p className="hero-sign"><strong>Naveen Kanth</strong><span>BI Developer</span></p>
        </div>
        <div className="hero-photo-wrap"><img src={photo.url} alt="Portrait of Naveen Kanth" /></div>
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
