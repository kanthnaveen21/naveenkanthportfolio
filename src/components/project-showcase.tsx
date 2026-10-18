import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import welcome from "@/assets/projects/walmart-welcome.png.asset.json";
import product from "@/assets/projects/walmart-product.png.asset.json";
import executive from "@/assets/projects/walmart-executive.png.asset.json";
import customer from "@/assets/projects/walmart-customer.png.asset.json";
import report from "@/assets/projects/walmart.pbix.asset.json";
import bundle from "@/assets/projects/walmart-project.zip.asset.json";

const slides = [
  { name: "Welcome page", image: welcome },
  { name: "Product details", image: product },
  { name: "Executive overview", image: executive },
  { name: "Customer analytics", image: customer },
];

export function ProjectShowcase({ downloads = false }: { downloads?: boolean }) {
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
    <article>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-primary">Power BI · Retail analytics</p>
          <h3 className="font-display text-4xl text-foreground sm:text-5xl">Walmart Retail Analytics</h3>
        </div>
        <span className="text-sm text-muted-foreground">01 / Portfolio project</span>
      </div>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Walmart dashboard images"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); carousel?.scrollPrev(); }
          if (event.key === "ArrowRight") { event.preventDefault(); carousel?.scrollNext(); }
        }}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div ref={viewportRef} className="overflow-hidden rounded-lg border border-border">
          <div className="flex touch-pan-y">
            {slides.map((slide, index) => (
              <div key={slide.name} className="min-w-0 flex-[0_0_100%]" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}: ${slide.name}`} aria-hidden={index !== selected}>
                <img src={slide.image.url} alt={`Walmart Retail Analytics — ${slide.name}`} loading={index === 0 ? "eager" : "lazy"} className="aspect-video w-full bg-card object-contain" draggable={false} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex min-h-20 items-center justify-between gap-3 border-b border-border py-4">
          <p aria-live="polite" className="text-sm text-foreground"><span className="mr-3 text-muted-foreground">{String(selected + 1).padStart(2, "0")} / 04</span>{slides[selected]?.name}</p>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" size="icon" aria-label="Previous project image" title="Previous image" onClick={() => carousel?.scrollPrev()}><ArrowLeft /></Button>
            <Button variant="outline" size="icon" aria-label="Next project image" title="Next image" onClick={() => carousel?.scrollNext()}><ArrowRight /></Button>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
          {slides.map((slide, index) => (
            <Button key={slide.name} variant="ghost" aria-label={`Show ${slide.name}`} aria-pressed={index === selected} onClick={() => carousel?.scrollTo(index)} className={`h-auto min-w-0 flex-col gap-2 overflow-hidden rounded-md border p-1 hover:bg-muted sm:p-2 ${index === selected ? "border-primary bg-muted" : "border-border"}`}>
              <img src={slide.image.url} alt="" className="aspect-video w-full object-contain" loading="lazy" />
              <span className="hidden text-xs text-muted-foreground sm:block">{slide.name}</span>
            </Button>
          ))}
        </div>
      </div>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">A Power BI retail analytics project bringing together sales, products and customer insights through executive, product and customer reports. Built using synthetic Walmart-style data; not an official Walmart report.</p>
      {downloads && (
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild><a href={report.url} download="Walmart.pbix"><Download />Power BI file</a></Button>
          <Button asChild variant="outline"><a href={bundle.url} download="Walmart_Retail_Analytics.zip"><Download />Full project · ZIP</a></Button>
        </div>
      )}
    </article>
  );
}