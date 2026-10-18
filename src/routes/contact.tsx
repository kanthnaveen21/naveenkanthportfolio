import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import resume from "@/assets/resume.pdf.asset.json";
import { SiteShell, PageTitle, head } from "@/components/site-shell";

export const Route = createFileRoute("/contact")({
  head: () => head("Contact — Naveen Kanth", "Get in touch with Naveen Kanth for BI, SSRS and Power BI roles or collaboration."),
  component: Contact,
});

const EMAIL = "kanthnaveen21@gmail.com";
const field = "w-full border-b border-input bg-transparent py-3 outline-none transition-colors focus:border-primary";

function Contact() {
  const [f, setF] = useState({ name: "", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Hello from ${f.name}`)}&body=${encodeURIComponent(f.message)}`;
  };
  return (
    <SiteShell>
      <PageTitle eyebrow="Contact" title={<>Let's <span className="text-primary">talk</span></>} />
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <a href={`mailto:${EMAIL}`} className="ink-link break-all font-display text-4xl tracking-wide text-foreground hover:text-primary sm:text-5xl">{EMAIL}</a>
        <ul className="mt-8 flex flex-wrap gap-6 text-sm uppercase tracking-widest text-muted-foreground">
          <li><a className="ink-link hover:text-primary" href="tel:+918331865517">+91 83318 65517</a></li>
          <li><a className="ink-link hover:text-primary" href="https://www.linkedin.com/in/naveen-m-307b6b1b7/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className="ink-link hover:text-primary" href={resume.url} download="Naveen_Kanth_Resume.pdf">Resume (PDF)</a></li>
        </ul>
        <form onSubmit={submit} className="mt-16 max-w-2xl space-y-8 border-t border-border pt-10">
          <input required maxLength={100} placeholder="Your name" className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <textarea required maxLength={2000} rows={5} placeholder="Your message" className={field} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          <button className="rounded-full bg-primary px-8 py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105">Send message</button>
        </form>
      </div>
    </SiteShell>
  );
}
