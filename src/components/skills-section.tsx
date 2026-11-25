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
        className="skills-wave relative mx-auto max-w-6xl flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pt-4 pb-6 [&>article]:w-56 [&>article]:shrink-0 [&>article]:snap-start">
        {(Object.keys(skillDetails) as SkillId[]).map((id, i) => {
          const skill = skillDetails[id];
          const image = images[id];
          const Icon = id in icons ? icons[id as keyof typeof icons] : null;
          const offset = ["sm:pt-40", "sm:pt-16", "sm:pt-32", "sm:pt-4"][i % 4];
          return (
            <article key={id} className={`relative z-10 flex min-w-0 flex-col items-start text-left pt-4 ${offset}`}>
              <span className="skill-orb flex size-20 items-center justify-center rounded-full">
                {image ? <img src={image} alt="" loading="lazy" width={44} height={44} className="size-11 object-contain" /> : Icon ? <Icon className="size-9 text-primary" strokeWidth={1.4} /> : null}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-foreground">{skill.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
