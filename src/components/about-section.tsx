import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/site-shell";
import page1 from "@/assets/resume-page-1.png.asset.json";
import page2 from "@/assets/resume-page-2.png.asset.json";

const pages = [
  { name: "Page 1", image: page1 },
  { name: "Page 2", image: page2 },
];

export function AboutSection() {
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);
  const updateSelected = useCallback(() => {
    if (carousel) setSelected(carousel.selectedScrollSnap());
  }, [carousel]);

  useEffect(() => {
    if (!carousel) return;
    updateSelected();
    carousel.on("select", updateSelected);
    return () => { carousel.off("select", updateSelected); };
  }, [carousel, updateSelected]);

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
          <p className="mb-3 text-xs uppercase tracking-widest text-primary">My résumé</p>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Résumé pages"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") { event.preventDefault(); carousel?.scrollPrev(); }
              if (event.key === "ArrowRight") { event.preventDefault(); carousel?.scrollNext(); }
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div ref={viewportRef} className="overflow-hidden rounded-2xl border border-border">
              <div className="flex touch-pan-y">
                {pages.map((page, index) => (
                  <div key={page.name} className="min-w-0 flex-[0_0_100%]" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${pages.length}: ${page.name}`} aria-hidden={index !== selected}>
                    <img src={page.image.url} alt={`Résumé ${page.name}`} loading={index === 0 ? "eager" : "lazy"} className="w-full bg-card object-contain" draggable={false} />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p aria-live="polite" className="text-sm text-foreground">
                <span className="mr-3 text-muted-foreground">{String(selected + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}</span>
                {pages[selected]?.name}
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" aria-label="Previous résumé page" title="Previous page" onClick={() => carousel?.scrollPrev()}><ArrowLeft /></Button>
                <Button variant="outline" size="icon" aria-label="Next résumé page" title="Next page" onClick={() => carousel?.scrollNext()}><ArrowRight /></Button>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {pages.map((page, index) => (
                <Button key={page.name} variant="ghost" aria-label={`Show résumé ${page.name}`} aria-pressed={index === selected} onClick={() => carousel?.scrollTo(index)} className={`h-auto overflow-hidden rounded-md border p-1 hover:bg-muted ${index === selected ? "border-primary bg-muted" : "border-border"}`}>
                  <img src={page.image.url} alt="" className="w-full object-contain" loading="lazy" />
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
