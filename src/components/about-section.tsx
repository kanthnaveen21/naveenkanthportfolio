import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageTitle } from "@/components/site-shell";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import page1 from "@/assets/resume-page-1.png.asset.json";
import page2 from "@/assets/resume-page-2.png.asset.json";

const resumePages = [
  {
    src: page1.url,
    alt: "Résumé of Naveen Kanth Munagala — page 1: professional summary and skills",
  },
  {
    src: page2.url,
    alt: "Résumé of Naveen Kanth Munagala — page 2: professional experience",
  },
];

export function AboutSection() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<"l" | "r">("r");
  const [popup, setPopup] = useState<{ pinned: boolean } | null>(null);
  const resumeTrigger = useRef<HTMLButtonElement | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);

  const clearHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };
  const cancelClose = () => {
    if (exitTimer.current) clearTimeout(exitTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    exitTimer.current = setTimeout(() => setPopup(current => current?.pinned ? current : null), 200);
  };
  const pin = () => setPopup(current => current ? { ...current, pinned: true } : null);

  useEffect(() => cancelClose, []);

  useEffect(() => () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    if (exitTimer.current) clearTimeout(exitTimer.current);
  }, []);

  // While a hover popup is open, close it 200ms after the pointer rests
  // away from both the résumé card and the popup. Leave events alone
  // flicker here: the dialog overlay covers the pointer when the popup
  // opens, firing a synthetic leave on the trigger.
  const popupState = popup === null ? "closed" : popup.pinned ? "pinned" : "hover";
  useEffect(() => {
    if (popupState !== "hover") return;
    const inside = (rect: DOMRect | undefined, x: number, y: number) =>
      !!rect && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    const onMove = (event: PointerEvent) => {
      const overPopup = inside(popupRef.current?.getBoundingClientRect(), event.clientX, event.clientY);
      const overTrigger = inside(resumeTrigger.current?.getBoundingClientRect(), event.clientX, event.clientY);
      if (overPopup || overTrigger) cancelClose();
      else scheduleClose();
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [popupState]);

  const go = (target: number) => {
    const next = (target + resumePages.length) % resumePages.length;
    if (next === page) return;
    setDirection(next > page ? "r" : "l");
    setPage(next);
  };

  const current = resumePages[page] ?? resumePages[0]!;


  return (
    <section id="about" aria-label="About" className="portfolio-section border-t border-border">
      <PageTitle eyebrow="About" title={<>Hello, I'm <span className="text-primary">Naveen Kanth</span></>} />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p className="font-display text-4xl leading-tight tracking-wide text-foreground">I transform complex data into actionable insight.</p>
          <p>I'm a Senior Software Engineer and BI developer with around 4 years of experience in SQL Server and Power BI, specialising in interactive dashboards, data modelling and ETL workflows.</p>
          <p>From SSIS pipelines into the warehouse, to SSRS reports delivered on schedule, to Power BI dashboards secured with Row-Level Security — I build reporting that stakeholders can trust.</p>
          <div className="grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
            {[["Model", "Star & snowflake schemas with clean fact and dimension tables."], ["Integrate", "SSIS and Power Query pipelines from many sources."], ["Visualise", "KPI dashboards and reports that drive decisions."]].map(([t, d]) => (
              <div key={t}>
                <h2 className="font-display text-3xl tracking-wide text-primary">{t}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="self-start">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs uppercase tracking-widest text-primary">My résumé</p>
            <div className="flex items-center gap-2">
              <span aria-live="polite" className="text-xs tabular-nums text-muted-foreground">
                Page {page + 1} / {resumePages.length}
              </span>
              <button
                type="button"
                onClick={() => go(page - 1)}
                aria-label="Previous résumé page"
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(page + 1)}
                aria-label="Next résumé page"
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={popup !== null}
            aria-label="Open résumé preview"
            onPointerEnter={event => {
              if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
              cancelClose();
              clearHover();
              hoverTimer.current = setTimeout(() => {
                resumeTrigger.current = event.currentTarget;
                setPopup({ pinned: false });
              }, 300);
            }}
            onPointerLeave={() => {
              clearHover();
            }}
            onClick={event => {
              clearHover();
              resumeTrigger.current = event.currentTarget;
              setPopup({ pinned: true });
            }}
            className="block w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <div className="overflow-hidden rounded-2xl border border-border">
              <img
                key={page}
                src={current.src}
                alt={current.alt}

                loading="lazy"
                draggable={false}
                className={`w-full bg-card object-contain transition-transform duration-300 hover:scale-[1.02] ${direction === "r" ? "anim-slide-r" : "anim-slide-l"}`}
              />
            </div>
          </button>
        </div>
      </div>
      <Dialog open={popup !== null} onOpenChange={open => { if (!open) setPopup(null); }}>
        {popup !== null && <DialogContent ref={popupRef} aria-describedby={undefined} className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg bg-skill-popup p-4 sm:p-6"
          onPointerEnter={cancelClose}
          onPointerLeave={scheduleClose}
          onPointerDown={pin}
          onPointerDownOutside={event => {
            const original = event.detail.originalEvent;
            const rect = resumeTrigger.current?.getBoundingClientRect();
            if (popup && !popup.pinned && rect && original.clientX >= rect.left && original.clientX <= rect.right && original.clientY >= rect.top && original.clientY <= rect.bottom) {
              event.preventDefault();
              pin();
            }
          }}
          onCloseAutoFocus={event => { event.preventDefault(); resumeTrigger.current?.focus({ preventScroll: true }); }}>
          <DialogTitle className="sr-only">Résumé preview</DialogTitle>
          <div className="mb-4 flex items-center justify-between gap-3 pr-8">
            <p className="text-xs uppercase tracking-widest text-primary">My résumé</p>
            <div className="flex items-center gap-2">
              <span aria-live="polite" className="text-xs tabular-nums text-muted-foreground">
                Page {page + 1} / {resumePages.length}
              </span>
              <button
                type="button"
                onClick={() => go(page - 1)}
                aria-label="Previous résumé page"
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(page + 1)}
                aria-label="Next résumé page"
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-border">
            <img
              key={`popup-${page}`}
              src={current.src}
              alt={current.alt}
              loading="lazy"
              draggable={false}
              className={`w-full bg-card object-contain ${direction === "r" ? "anim-slide-r" : "anim-slide-l"}`}
            />
          </div>
        </DialogContent>}
      </Dialog>
    </section>
  );
}
