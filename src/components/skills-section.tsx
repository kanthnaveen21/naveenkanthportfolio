import { useEffect, useRef } from "react";
import { Braces, CloudUpload, Workflow, CodeXml } from "lucide-react";
import { skillDetails, type SkillId } from "@/lib/skill-details";
import sql from "@/assets/skills/sql.png";
import ssrs from "@/assets/skills/ssrs.png";
import powerbi from "@/assets/skills/powerbi.png";
import ssis from "@/assets/skills/ssis.png";
import excel from "@/assets/skills/excel.png";

const images: Partial<Record<SkillId, string>> = { sql, ssrs, powerbi, ssis, excel };
const icons = { dax: Braces, powerquery: Workflow, service: CloudUpload, python: CodeXml };

export function SkillsSection() {
  const row = useRef<HTMLDivElement | null>(null);
  const paused = useRef(false);
  const touchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const el = row.current;
      if (!el || paused.current) return;
      const card = el.firstElementChild as HTMLElement | null;
      const step = (card?.offsetWidth ?? 256) + 16;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: step, behavior: "smooth" });
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => () => {
    if (touchTimer.current) clearTimeout(touchTimer.current);
  }, []);

  return (
    <section id="skills" aria-label="Skills" className="portfolio-section paper-surface px-6 py-20">
      <p className="mx-auto flex max-w-6xl items-center gap-2 text-xs font-medium uppercase text-primary">
        <span className="inline-block size-1.5 bg-primary" /> What I work with
      </p>
      <h2 className="mx-auto mt-4 mb-10 max-w-6xl font-display text-6xl text-foreground">Skills</h2>
      <div ref={row}
        onPointerEnter={() => { paused.current = true; }}
        onPointerLeave={() => { paused.current = false; }}
        onTouchStart={() => {
          if (touchTimer.current) clearTimeout(touchTimer.current);
          paused.current = true;
        }}
        onTouchEnd={() => {
          touchTimer.current = setTimeout(() => { paused.current = false; }, 3000);
        }}
        className="mx-auto max-w-6xl flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pt-2 pb-4 [&>*]:w-64 [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-72">
        {(Object.keys(skillDetails) as SkillId[]).map(id => {
          const skill = skillDetails[id];
          const image = images[id];
          const Icon = id in icons ? icons[id as keyof typeof icons] : null;
          return (
            <article key={id} className="flex min-h-64 min-w-0 flex-col items-start justify-start rounded-lg border border-border bg-card p-5 text-left sm:p-6">
              {image ? <img src={image} alt="" loading="lazy" width={80} height={80} className="skill-icon size-20 object-contain" /> : Icon ? <span className="flex size-20 items-center justify-center text-primary"><Icon className="size-14" strokeWidth={1.4} /></span> : null}
              <h3 className="mt-5 font-display text-2xl text-foreground">{skill.title}</h3>
              <p className="mt-1 text-sm font-normal leading-relaxed text-muted-foreground">{skill.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
