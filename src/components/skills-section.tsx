import { useEffect, useRef, useState } from "react";
import { Braces, CloudUpload, Workflow, CodeXml } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { skillDetails, type SkillId } from "@/lib/skill-details";
import sql from "@/assets/skills/sql.png";
import ssrs from "@/assets/skills/ssrs.png";
import powerbi from "@/assets/skills/powerbi.png";
import ssis from "@/assets/skills/ssis.png";
import excel from "@/assets/skills/excel.png";

const images: Partial<Record<SkillId, string>> = { sql, ssrs, powerbi, ssis, excel };
const icons = { dax: Braces, powerquery: Workflow, service: CloudUpload, python: CodeXml };
type OpenSkill = { id: SkillId; pinned: boolean };

export function SkillsSection() {
  const [active, setActive] = useState<OpenSkill | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const content = useRef<HTMLDivElement | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };
  const pin = () => setActive(current => current ? { ...current, pinned: true } : null);
  const cancelClose = () => {
    if (exitTimer.current) clearTimeout(exitTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    exitTimer.current = setTimeout(() => setActive(current => current?.pinned ? current : null), 200);
  };

  useEffect(() => cancelClose, []);

  useEffect(() => () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    if (exitTimer.current) clearTimeout(exitTimer.current);
  }, []);

  // While a hover popup is open, close it 200ms after the pointer rests
  // away from both the skill card and the popup. Leave events alone
  // flicker here: the dialog overlay covers the pointer when the popup
  // opens, firing a synthetic leave on the trigger.
  const popupState = active === null ? "closed" : active.pinned ? "pinned" : "hover";
  useEffect(() => {
    if (popupState !== "hover") return;
    const inside = (rect: DOMRect | undefined, x: number, y: number) =>
      !!rect && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    const onMove = (event: PointerEvent) => {
      const overPopup = inside(content.current?.getBoundingClientRect(), event.clientX, event.clientY);
      const overTrigger = inside(trigger.current?.getBoundingClientRect(), event.clientX, event.clientY);
      if (overPopup || overTrigger) cancelClose();
      else scheduleClose();
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [popupState]);

  // Auto-advance the skill row one card every 2.5s; pause while the visitor
  // points at it, touches it, or has a popup open.
  const row = useRef<HTMLDivElement | null>(null);
  const paused = useRef(false);
  const popupOpen = active !== null;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const el = row.current;
      if (!el || paused.current || popupOpen) return;
      const card = el.firstElementChild as HTMLElement | null;
      const step = (card?.offsetWidth ?? 256) + 16;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: step, behavior: "smooth" });
    }, 2500);
    return () => window.clearInterval(id);
  }, [popupOpen]);

  const selected = active ? skillDetails[active.id] : null;
  return (
    <section id="skills" aria-label="Skills" className="portfolio-section paper-surface px-6 py-20">
      <p className="mx-auto flex max-w-6xl items-center gap-2 text-xs font-medium uppercase text-primary">
        <span className="inline-block size-1.5 bg-primary" /> What I work with
      </p>
      <h2 className="mx-auto mt-4 mb-10 max-w-6xl font-display text-6xl text-foreground">Skills</h2>
      <div ref={row}
        onPointerEnter={() => { paused.current = true; }}
        onPointerLeave={() => { paused.current = false; }}
        onTouchStart={() => { paused.current = true; }}
        onTouchEnd={() => { window.setTimeout(() => { paused.current = false; }, 3000); }}
        className="mx-auto max-w-6xl flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pt-2 pb-4 [&>*]:w-64 [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-72">
        {(Object.keys(skillDetails) as SkillId[]).map(id => {
          const skill = skillDetails[id];
          const image = images[id];
          const Icon = id in icons ? icons[id as keyof typeof icons] : null;
          return (
            <Button key={id} variant="ghost" aria-haspopup="dialog" aria-expanded={active?.id === id}
              className="group flex h-full min-h-64 min-w-0 flex-col items-start justify-start gap-0 whitespace-normal rounded-lg border border-border bg-card p-5 text-left transition-all hover:-translate-y-1 hover:border-primary hover:bg-card hover:text-foreground sm:p-6"
              onPointerEnter={event => {
                if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
                const element = event.currentTarget;
                clearHover();
                hoverTimer.current = setTimeout(() => {
                  trigger.current = element;
                  setActive({ id, pinned: false });
                }, 300);
              }}
              onPointerLeave={() => {
                clearHover();
              }}
              onClick={event => {
                clearHover();
                trigger.current = event.currentTarget;
                setActive({ id, pinned: true });
              }}>
              {image ? <img src={image} alt="" loading="lazy" width={80} height={80} className="skill-icon size-20 object-contain" /> : Icon ? <span className="flex size-20 items-center justify-center text-primary"><Icon className="size-14!" strokeWidth={1.4} /></span> : null}
              <span className="mt-5 font-display text-2xl text-foreground group-hover:text-primary">{skill.title}</span>
              <span className="mt-1 text-sm font-normal leading-relaxed text-muted-foreground">{skill.description}</span>
            </Button>
          );
        })}
      </div>
      <Dialog open={active !== null} onOpenChange={open => { if (!open) setActive(null); }}>
        {selected && <DialogContent ref={content} aria-describedby={undefined} className="skill-dialog max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg bg-skill-popup p-6 sm:p-8"
          onPointerDown={pin}
          onPointerEnter={cancelClose}
          onPointerLeave={scheduleClose}
          onPointerDownOutside={event => {
            const original = event.detail.originalEvent;
            const rect = trigger.current?.getBoundingClientRect();
            if (active && !active.pinned && rect && original.clientX >= rect.left && original.clientX <= rect.right && original.clientY >= rect.top && original.clientY <= rect.bottom) {
              event.preventDefault();
              pin();
            }
          }}
          onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus({ preventScroll: true }); }}>
          <DialogTitle className="pr-8 font-display text-4xl leading-tight text-primary">{selected.title}</DialogTitle>
          <span className="w-fit rounded-sm border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{selected.level}</span>
          <ul className="mt-2 space-y-3 text-sm leading-relaxed text-foreground sm:text-base">
            {selected.bullets.map(bullet => <li key={bullet} className="flex items-start gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /><span>{bullet}</span></li>)}
          </ul>
        </DialogContent>}
      </Dialog>
    </section>
  );
}