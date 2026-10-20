import { useEffect, useState } from "react";
import { ArrowRight, Download, Linkedin, Mail, Phone } from "lucide-react";
import resume from "@/assets/resume.pdf.asset.json";
import { Button } from "@/components/ui/button";
import photo from "@/assets/naveen.jpg.asset.json";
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

  const card = "group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
  const chip = "self-start rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground shadow-sm";

  return (
    <div
      role="region"
      aria-label="Welcome"
      className={`fixed inset-0 z-50 overflow-y-auto bg-background transition-all duration-600 ease-[cubic-bezier(.22,.8,.3,1)] motion-reduce:transition-none ${leaving ? "-translate-y-full opacity-0" : ""}`}
    >
      <div className="welcome-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-6 py-8 sm:py-12">
        <header className="anim-slide-b flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl tracking-wide text-foreground">NK<span className="text-primary">.</span></span>
            <a href="mailto:kanthnaveen21@gmail.com" className="ink-link hidden text-sm text-muted-foreground hover:text-primary sm:inline">kanthnaveen21@gmail.com</a>
          </div>
          <Button variant="outline" className="rounded-full" onClick={() => enter("home")}>
            Skip intro
          </Button>
        </header>

        <section className="mt-14 sm:mt-20">
          <h1 className="font-display text-5xl leading-[1.05] tracking-wide text-foreground sm:text-7xl lg:text-8xl">
            <span className="anim-slide-l block">
              Hi, I'm{" "}
              <img src={photo.url} alt="" className="mx-1 inline-block size-14 -translate-y-1 rounded-2xl border-2 border-card object-cover align-middle shadow-lg sm:size-20" />{" "}
              Naveen Kanth!
            </span>
            <span className="anim-slide-r block" style={{ animationDelay: "0.1s" }}>
              <span className="text-muted-foreground/50">I'm a </span><span className="text-primary">BI Developer.</span>
            </span>
            <span className="anim-slide-l flex flex-wrap items-center gap-x-6 gap-y-3" style={{ animationDelay: "0.2s" }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 font-sans text-sm font-medium tracking-normal text-foreground">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
                </span>
                Open to work
              </span>
            </span>
          </h1>

          <div className="anim-slide-b mt-10 flex flex-col gap-6 sm:flex-row sm:items-center" style={{ animationDelay: "0.3s" }}>
            <Button onClick={() => enter("home")} className="h-auto self-start rounded-full px-8 py-4 text-base font-semibold">
              Enter portfolio <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
            <p className="max-w-md text-lg leading-snug text-muted-foreground">
              Feel free to explore my portfolio and reach out — I'd love to connect!
            </p>
          </div>
        </section>

        <section aria-label="Quick look" className="anim-slide-b mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" style={{ animationDelay: "0.45s" }}>
          <button type="button" onClick={() => enter("experience")} className={card}>
            <span className={chip}>My experience</span>
            <ol className="mt-5 space-y-4 border-l border-border pl-5">
              {roles.map(([title, company]) => (
                <li key={title} className="relative">
                  <span className="absolute -left-[25px] top-1.5 size-2.5 rounded-full bg-primary" aria-hidden="true" />
                  <p className="font-medium text-foreground">{title}</p>
                  <p className="text-sm text-muted-foreground">{company}</p>
                </li>
              ))}
            </ol>
          </button>

          <button type="button" onClick={() => enter("skills")} className={card}>
            <span className={chip}>What I work with</span>
            <div className="mt-5 flex flex-wrap gap-2">
              {tools.map((t) => (
                <span key={t} className="rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors group-hover:border-primary/50 group-hover:text-foreground">{t}</span>
              ))}
            </div>
          </button>

          <button type="button" onClick={() => enter("projects")} className={`${card} sm:col-span-2 lg:col-span-1`}>
            <span className={chip}>Featured project</span>
            <p className="mt-4 font-medium text-foreground">{slides[slide]?.title}</p>
            <p className="text-sm text-muted-foreground">{slides[slide]?.kind}</p>
            <div className="relative mx-auto mt-4 h-28 w-full max-w-[220px] overflow-hidden rounded-xl border border-border bg-background" aria-hidden="true">
              {slides.map((sl, i) => (
                <img key={sl.src} src={sl.src} alt="" className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-700 ${i === slide ? "opacity-100" : "opacity-0"}`} />
              ))}
            </div>
            <div className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
              {slides.map((sl, i) => (
                <span key={sl.src} className={`h-1.5 rounded-full transition-all ${i === slide ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/40"}`} />
              ))}
            </div>
          </button>
        </section>

        <footer className="mt-10 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" aria-hidden="true" />
              <a href="mailto:kanthnaveen21@gmail.com" className="ink-link hover:text-primary">kanthnaveen21@gmail.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-primary" aria-hidden="true" />
              <a href="tel:+918331865517" className="ink-link hover:text-primary">+91 83318 65517</a>
            </li>
            <li className="flex items-center gap-2">
              <Linkedin className="size-4 text-primary" aria-hidden="true" />
              <a href="https://www.linkedin.com/in/naveen-m-307b6b1b7/" target="_blank" rel="noopener noreferrer" className="ink-link hover:text-primary">LinkedIn</a>
            </li>
          </ul>
          <Button asChild variant="outline" className="self-start rounded-full">
            <a href={resume.url} download="Naveen_Kanth_Resume.pdf">
              <Download className="size-4" aria-hidden="true" /> Download résumé
            </a>
          </Button>
        </footer>
      </div>
    </div>
  );
}
