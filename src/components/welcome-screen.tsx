import { useEffect, useState } from "react";
import { ArrowRight, Download, Linkedin, Mail, Phone } from "lucide-react";
import resume from "@/assets/resume.pdf.asset.json";
import { Button } from "@/components/ui/button";
import photo from "@/assets/naveen-welcome-cutout.png.asset.json";
import walmart from "@/assets/projects/walmart-welcome.png.asset.json";
import walmartExec from "@/assets/projects/walmart-executive.png.asset.json";
import walmartProduct from "@/assets/projects/walmart-product.png.asset.json";
import walmartCustomer from "@/assets/projects/walmart-customer.png.asset.json";
import excel from "@/assets/projects/excel-dashboard.png.asset.json";

const slides = [
  { src: walmart.url, title: "Walmart-style Retail Analytics", kind: "Power BI · Welcome page" },
  { src: walmartExec.url, title: "Walmart-style Retail Analytics", kind: "Power BI · Executive overview" },
  { src: walmartProduct.url, title: "Walmart-style Retail Analytics", kind: "Power BI · Product details" },
  { src: walmartCustomer.url, title: "Walmart-style Retail Analytics", kind: "Power BI · Customer insights" },
  { src: excel.url, title: "Interactive Excel Sales Dashboard", kind: "Excel dashboard" },
];

const roles = [
  ["Senior Software Engineer", "Clover Infotech"],
  ["Associate", "PW (PhysicsWallah)"],
  ["PE – AR HW Annotation & Tech", "Cognizant"],
] as const;

const tools = ["Power BI", "SSRS", "SSIS", "SQL Server", "DAX", "Power Query", "Looker Studio", "Excel"];

/** Full-screen welcome page shown before the portfolio; `onEnter` reveals the portfolio at a section. */
export function WelcomeScreen({ onEnter }: { onEnter: (section: string) => void }) {
  const [leaving, setLeaving] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setSlide((i) => (i + 1) % slides.length), 3000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  const enter = (section = "home") => {
    if (leaving) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLeaving(true);
    window.setTimeout(() => onEnter(section), reduce ? 0 : 600);
  };

  return (
    <div role="region" aria-label="Welcome"
      className={`welcome-canvas fixed inset-0 z-50 overflow-y-auto transition-all duration-600 motion-reduce:transition-none ${leaving ? "-translate-y-full opacity-0" : ""}`}>
      <div className="welcome-frame">
        <section className="welcome-hero photo-hero photo-surface">
          <img src={photo.url} alt="Naveen Kanth Munagala" className="hero-photo" />
          <header className="relative flex items-center justify-between gap-4">
            <span className="font-display text-3xl">NAVEEN<span className="text-primary">.</span></span>
            <nav aria-label="Welcome navigation" className="hidden gap-3 lg:flex">
              {["about", "experience", "projects", "contact"].map(section => (
                <Button key={section} variant="ghost" className="text-foreground capitalize hover:bg-transparent hover:text-foreground" onClick={() => enter(section)}>{section}</Button>
              ))}
            </nav>
            <Button variant="outline" className="rounded-full border-foreground/30 bg-transparent text-foreground hover:bg-transparent hover:text-foreground" onClick={() => enter("home")}>Skip intro <ArrowRight /></Button>
          </header>
          <div className="mt-16 sm:mt-20">
            <p className="mb-5 text-xs uppercase text-primary">SSRS / Power BI / SQL Server</p>
            <h1 className="welcome-heading anim-slide-l font-display uppercase">Hi, I'm<br />Naveen Kanth!</h1>
            <p className="mt-5 text-xl text-foreground">I'm a BI Developer.</p>
            <Button onClick={() => enter("home")} className="mt-8 h-12 rounded-full px-7 font-semibold">Enter portfolio <ArrowRight /></Button>
          </div>
          <span className="absolute bottom-8 right-8 inline-flex items-center gap-2 rounded-full border border-foreground/30 bg-background/80 px-4 py-2 text-xs text-foreground">
            <span className="size-2 rounded-full bg-primary" /> Open to work
          </span>
        </section>

        <div className="paper-surface">
          <section className="welcome-summary">
            <p className="font-display">Feel free to explore my portfolio and reach out — <span className="text-primary">I'd love to connect!</span></p>
          </section>
          <section aria-label="Quick look" className="welcome-quick grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Button variant="ghost" onClick={() => enter("experience")} className="welcome-choice group flex flex-col hover:bg-card hover:text-foreground">
              <span className="flex items-center justify-between text-xs uppercase">My experience <ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
              <ol className="mt-7 space-y-5 border-l border-foreground/20 pl-4">
                {roles.map(([title, company]) => (
                  <li key={title} className="relative">
                    <span className="timeline-dot absolute -left-[20px] top-1.5 size-2 rounded-full" aria-hidden="true" />
                    <p className="text-base font-semibold">{title}</p><p className="mt-1 text-sm font-normal">{company}</p>
                  </li>
                ))}
              </ol>
            </Button>
            <Button variant="ghost" onClick={() => enter("skills")} className="welcome-choice group flex flex-col bg-card hover:bg-card hover:text-foreground">
              <span className="flex items-center justify-between text-xs uppercase">What I work with <ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
              <p className="mt-7 font-display text-4xl leading-none">From raw data.<br /><span className="text-primary">To clear insight.</span></p>
              <div className="mt-6 flex flex-wrap gap-2">{tools.map(t => <span key={t} className="rounded-full border border-border px-3 py-1.5 text-xs font-normal text-muted-foreground">{t}</span>)}</div>
            </Button>
            <Button variant="ghost" onClick={() => enter("projects")} className="welcome-choice group flex flex-col bg-card hover:bg-card hover:text-foreground sm:col-span-2 lg:col-span-1">
              <span className="flex items-center justify-between text-xs uppercase">Featured project <ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
              <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-md border border-border bg-background" aria-hidden="true">
                {slides.map((sl, i) => <img key={sl.src} src={sl.src} alt="" className={`absolute inset-0 size-full object-contain transition-opacity duration-700 ${i === slide ? "opacity-100" : "opacity-0"}`} />)}
              </div>
              <p className="mt-4 text-base font-semibold">{slides[slide]?.title}</p>
              <p className="mt-1 text-xs font-normal text-muted-foreground">{slides[slide]?.kind}</p>
              <div className="mt-4 flex gap-1.5" aria-hidden="true">{slides.map((sl, i) => <span key={sl.src} className={`h-1 rounded-full ${i === slide ? "w-5 bg-primary" : "w-2 bg-border"}`} />)}</div>
            </Button>
          </section>
        </div>

        <footer className="welcome-footer photo-surface">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div><p className="font-display text-3xl">Let's connect.</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <li><a href="mailto:kanthnaveen21@gmail.com" className="flex items-center gap-2 hover:text-primary"><Mail className="size-4 text-primary" />kanthnaveen21@gmail.com</a></li>
                <li><a href="tel:+918331865517" className="flex items-center gap-2 hover:text-primary"><Phone className="size-4 text-primary" />+91 83318 65517</a></li>
                <li><a href="https://www.linkedin.com/in/naveen-m-307b6b1b7/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary"><Linkedin className="size-4 text-primary" />LinkedIn</a></li>
              </ul>
            </div>
            <Button asChild className="h-11 self-start rounded-full px-6"><a href={resume.url} download="Naveen_Kanth_Resume.pdf"><Download />Download résumé</a></Button>
          </div>
          <p aria-hidden="true" className="welcome-wordmark font-display">NAVEEN KANTH.</p>
        </footer>
      </div>
    </div>
  );
}
