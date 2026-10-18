import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle, head } from "@/components/site-shell";
import { ProjectShowcase, type Project } from "@/components/project-showcase";
import welcome from "@/assets/projects/walmart-welcome.png.asset.json";
import product from "@/assets/projects/walmart-product.png.asset.json";
import executive from "@/assets/projects/walmart-executive.png.asset.json";
import customer from "@/assets/projects/walmart-customer.png.asset.json";
import report from "@/assets/projects/walmart.pbix.asset.json";
import bundle from "@/assets/projects/walmart-project.zip.asset.json";
import excelShot from "@/assets/projects/excel-dashboard.png.asset.json";
import excelBook from "@/assets/projects/excel-sales-dashboard.xlsx.asset.json";

const projects: Project[] = [
  {
    eyebrow: "Power BI · Retail analytics",
    title: "Walmart Retail Analytics",
    tag: "01 / Portfolio project",
    slides: [
      { name: "Welcome page", image: welcome },
      { name: "Product details", image: product },
      { name: "Executive overview", image: executive },
      { name: "Customer analytics", image: customer },
    ],
    description: "A Power BI retail analytics project bringing together sales, products and customer insights through executive, product and customer reports. Built using synthetic Walmart-style data; not an official Walmart report.",
    downloads: [
      { label: "Power BI file", url: report.url, filename: "Walmart.pbix" },
      { label: "Full project · ZIP", url: bundle.url, filename: "Walmart_Retail_Analytics.zip" },
    ],
  },
  {
    eyebrow: "Excel · Sales dashboard",
    title: "Interactive Excel Sales Dashboard",
    tag: "02 / Portfolio project",
    slides: [{ name: "Sales dashboard", image: excelShot }],
    description: "An interactive sales dashboard built in Excel for the 2026 season: KPI cards for total revenue, gross profit, average price and units sold, a monthly revenue and profit trend, revenue by product category, top five bestsellers and a revenue-by-country map. Slicers for date, customer type, region and sales channel let any figure be filtered live, all driven by pivot tables and formulas over 2,707 order rows across four European regions.",
    downloads: [
      { label: "Excel workbook", url: excelBook.url, filename: "Interactive_Excel_Sales_Dashboard.xlsx" },
    ],
  },
];

export const Route = createFileRoute("/projects")({
  head: () => head("Projects — Naveen Kanth | Power BI & Excel Dashboards", "Explore Naveen Kanth's dashboard projects: a Power BI retail analytics report and an interactive Excel sales dashboard, with screenshots and downloadable files."),
  component: Projects,
});

function Projects() {
  return (
    <SiteShell>
      <PageTitle eyebrow="From data to insight" title="Projects" />
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
          Two self-built projects, each taken from raw data through to a report a person can actually read — one in Power BI, one in Excel. Screenshots and the working files are below.
        </p>
        {projects.map((project, index) => (
          <div key={project.title} className={index === 0 ? "mt-12" : "mt-20 border-t border-border pt-16"}>
            <ProjectShowcase project={project} />
          </div>
        ))}
      </section>
    </SiteShell>
  );
}
