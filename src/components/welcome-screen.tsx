import { useEffect, useState } from "react";
import { ArrowRight, Download, Linkedin, Mail, Phone } from "lucide-react";
import resume from "@/assets/resume.pdf.asset.json";
import { Button } from "@/components/ui/button";
import photo from "@/assets/naveen-welcome-cutout.png.asset.json";
import walmart from "@/assets/projects/walmart-welcome.png.asset.json";
import walmartExec from "@/assets/projects/walmart-executive.png.asset.json";
import walmartProduct from "@/assets/projects/walmart-product.png.asset.json";
import walmartCustomer from "@/assets/projects/walmart-customer.png.asset.json";
import sql from "@/assets/skills/sql.png";
import ssrs from "@/assets/skills/ssrs.png";
import powerbi from "@/assets/skills/powerbi.png";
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
  ["MIS Analyst", "Cognizant"],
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
        <header className="wl-nav">
          <span className="font-display text-2xl text-foreground">Naveen<span className="text-primary">Kanth</span></span>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            {[["Home","home"],["Skills","skills"],["Experience","experience"],["Projects","projects"],["Contact","contact"]].map(([l,id]) => (
              <button key={id} type="button" onClick={() => enter(id)} className={id === "home" ? "text-primary" : "text-foreground hover:text-primary"}>{l}</button>
            ))}
          </nav>
          <Button asChild className="rounded-full px-6"><a href={resume.url} download="Naveen_Kanth_Resume.pdf"><Download />Download CV</a></Button>
        </header>
        <section className="wl-hero">
          <div className="wl-text anim-slide-l">
            <p className="text-lg font-medium text-primary">Hello</p>
            <h1 className="mt-2 text-5xl text-foreground sm:text-6xl">I'm <strong className="font-bold">Naveen Kanth</strong></h1>
            <p className="mt-3 text-2xl text-foreground">BI <span className="text-primary">Developer</span></p>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">I build Power BI dashboards, SSRS reports and SQL pipelines that help teams make faster, clearer decisions.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button onClick={() => enter("home")} className="h-11 rounded-full px-8 font-semibold">Enter portfolio <ArrowRight /></Button>
              <a href="https://www.linkedin.com/in/naveen-m-307b6b1b7/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-foreground hover:text-primary"><Linkedin className="size-5" /></a>
              <a href="mailto:kanthnaveen21@gmail.com" aria-label="Email" className="text-foreground hover:text-primary"><Mail className="size-5" /></a>
              <a href="tel:+918331865517" aria-label="Phone" className="text-foreground hover:text-primary"><Phone className="size-5" /></a>
            </div>
          </div>
          <div className="wl-art">
            <svg className="wl-loop" viewBox="0 0 400 400" aria-hidden="true"><path d="M90 60 C220 10 380 40 360 200 S240 390 120 330 S20 140 90 60 Z" /><path d="M110 40 C260 0 400 90 340 230 S200 400 80 300 S40 90 110 40 Z" /></svg>
            <img src={photo.url} alt="Naveen Kanth Munagala" className="wl-photo" />
            <img src={powerbi} alt="Power BI" className="wl-tile wl-t1" />
            <img src={sql} alt="SQL Server" className="wl-tile wl-t2" />
            <img src={ssrs} alt="SSRS" className="wl-tile wl-t3" />
          </div>
        </section>
        <button type="button" onClick={() => enter("home")} aria-label="Scroll to portfolio" className="wl-mouse"><span /></button>
      </div>
    </div>
  );
}
