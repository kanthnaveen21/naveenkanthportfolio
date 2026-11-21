import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export type ProjectSlide = { name: string; image: { url: string } };
export type ProjectDownload = { label: string; url: string; filename: string };

export type Project = {
  eyebrow: string;
  title: string;
  tag: string;
  slides: ProjectSlide[];
  description: string;
  liveUrl?: string;
  downloads?: ProjectDownload[];
};

export function ProjectShowcase({ project }: { project: Project }) {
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

  const slides = project.slides;
  const single = slides.length < 2;

  return (
    <article>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-primary">{project.eyebrow}</p>
          <h3 className="font-display text-4xl text-foreground sm:text-5xl">{project.title}</h3>
        </div>
        <span className="text-sm text-muted-foreground">{project.tag}</span>
      </div>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${project.title} images`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (single) return;
          if (event.key === "ArrowLeft") { event.preventDefault(); carousel?.scrollPrev(); }
          if (event.key === "ArrowRight") { event.preventDefault(); carousel?.scrollNext(); }
        }}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div ref={viewportRef} className="overflow-hidden rounded-lg border border-border">
          <div className="flex touch-pan-y">
            {slides.map((slide, index) => (
              <div key={slide.name} className="min-w-0 flex-[0_0_100%]" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}: ${slide.name}`} aria-hidden={index !== selected}>
                <img src={slide.image.url} alt={`${project.title} — ${slide.name}`} loading={index === 0 ? "eager" : "lazy"} className="aspect-video w-full bg-card object-contain" draggable={false} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex min-h-20 items-center justify-between gap-3 border-b border-border py-4">
          <p aria-live="polite" className="text-sm text-foreground">
            <span className="mr-3 text-muted-foreground">{single ? "01 / 01" : `${String(selected + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`}</span>
            {slides[selected]?.name}
          </p>
          {!single && (
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="icon" aria-label="Previous project image" title="Previous image" onClick={() => carousel?.scrollPrev()}><ArrowLeft /></Button>
              <Button variant="outline" size="icon" aria-label="Next project image" title="Next image" onClick={() => carousel?.scrollNext()}><ArrowRight /></Button>
            </div>
          )}
        </div>
        {!single && (
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-4">
            {slides.map((slide, index) => (
              <Button key={slide.name} variant="ghost" aria-label={`Show ${slide.name}`} aria-pressed={index === selected} onClick={() => carousel?.scrollTo(index)} className={`h-auto min-w-0 flex-col gap-2 overflow-hidden rounded-md border p-1 hover:bg-muted sm:p-2 ${index === selected ? "border-primary bg-muted" : "border-border"}`}>
                <img src={slide.image.url} alt="" className="aspect-video w-full object-contain" loading="lazy" />
                <span className="hidden text-xs text-muted-foreground sm:block">{slide.name}</span>
              </Button>
            ))}
          </div>
        )}
      </div>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">{project.description}</p>
      {(project.downloads || project.liveUrl) && (
        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink />View live report</a>
            </Button>
          )}
          {project.downloads?.map((file) => (
            <Button key={file.label} asChild={file.url.startsWith("/")} variant={file.label === project.downloads?.[0]?.label ? undefined : "outline"}>
              {file.url.startsWith("/")
                ? <a href={file.url} download={file.filename}><Download />{file.label}</a>
                : <a href={file.url} target="_blank" rel="noopener noreferrer"><Download />{file.label}</a>}
            </Button>
          ))}
        </div>
      )}
    </article>
  );
}
