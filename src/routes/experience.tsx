import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageTitle, head } from "@/components/site-shell";

export const Route = createFileRoute("/experience")({
  head: () => head("Experience — Naveen", "Career timeline and technical skills of Naveen, senior software engineer."),
  component: Experience,
});

const roles = [
  { period: "2022 — Now", title: "Senior Software Engineer", company: "Fintech Co.", text: "Lead the core ledger team; own architecture for payment processing and settlement." },
  { period: "2019 — 2022", title: "Software Engineer II", company: "Cloud Platform Inc.", text: "Built internal developer tooling and observability used across 120 services." },
  { period: "2016 — 2019", title: "Software Engineer", company: "Product Studio", text: "Shipped web and mobile products for startups, from prototype to scale." },
];
const skills = {
  Languages: "TypeScript, Go, Python, Java, SQL",
  Frontend: "React, TanStack, Next.js, Design systems",
  Backend: "Node.js, gRPC, Kafka, Postgres, Redis",
  Infrastructure: "AWS, Kubernetes, Terraform, CI/CD",
};

function Experience() {
  return (
    <SiteShell>
      <PageTitle eyebrow="Career" title={<>Ten years, <span className="italic">many lessons</span></>} />
      <ol>
        {roles.map((r) => (
          <li key={r.period} className="grid gap-2 border-b border-border py-8 sm:grid-cols-[160px_1fr]">
            <span className="font-serif italic text-muted-foreground">{r.period}</span>
            <div>
              <h2 className="font-serif text-3xl text-primary">{r.title}</h2>
              <p className="text-sm uppercase tracking-widest text-muted-foreground">{r.company}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{r.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="mt-16 font-serif text-3xl text-primary">Skills</h2>
      <dl className="mt-6">
        {Object.entries(skills).map(([k, v]) => (
          <div key={k} className="grid gap-1 border-t border-border py-4 sm:grid-cols-[160px_1fr]">
            <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </SiteShell>
  );
}
