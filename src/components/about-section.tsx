import { useState } from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { PageTitle } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { ResumePreview } from "@/components/resume-preview";
import resume from "@/assets/resume.pdf.asset.json";

const pageCount = 2;

export function AboutSection() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<"l" | "r">("r");

  const go = (target: number) => {
    const next = (target + pageCount) % pageCount;
    if (next === page) return;
    setDirection(next > page ? "r" : "l");
    setPage(next);
  };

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
                Page {page + 1} / {pageCount}
              </span>
              <Button variant="outline" size="icon"
                type="button"
                onClick={() => go(page - 1)}
                aria-label="Previous résumé page"
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="outline" size="icon"
                type="button"
                onClick={() => go(page + 1)}
                aria-label="Next résumé page"
                className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
          <a
            href={resume.url}
            download="Naveen_Kanth_Resume.pdf"
            aria-label="Download my résumé as a PDF"
            className="group block w-full cursor-pointer overflow-hidden rounded-lg border border-border transition-colors duration-300 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ResumePreview page={page} direction={direction} />
          </a>
          <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <Download className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Download original résumé · PDF
          </p>
        </div>
      </div>
    </section>
  );
}
