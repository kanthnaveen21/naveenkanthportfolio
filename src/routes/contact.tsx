import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteShell, PageTitle, head } from "@/components/site-shell";

export const Route = createFileRoute("/contact")({
  head: () => head("Contact — Naveen", "Get in touch with Naveen for engineering roles, consulting or collaboration."),
  component: Contact,
});

const EMAIL = "hello@naveen.dev";
const field = "w-full border-b border-input bg-transparent py-3 outline-none transition-colors focus:border-primary";

function Contact() {
  const [f, setF] = useState({ name: "", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Hello from ${f.name}`)}&body=${encodeURIComponent(f.message)}`;
  };
  return (
    <SiteShell>
      <PageTitle eyebrow="Contact" title={<>Let's <span className="italic">talk</span></>} />
      <a href={`mailto:${EMAIL}`} className="ink-link font-serif text-4xl text-primary">{EMAIL}</a>
      <ul className="mt-8 flex flex-wrap gap-6 text-sm uppercase tracking-widest text-muted-foreground">
        <li><a className="ink-link hover:text-primary" href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
        <li><a className="ink-link hover:text-primary" href="https://github.com" target="_blank" rel="noreferrer">GitHub</a></li>
        <li><a className="ink-link hover:text-primary" href="#">Resume (PDF)</a></li>
      </ul>
      <form onSubmit={submit} className="mt-16 space-y-8 border-t border-border pt-10">
        <input required maxLength={100} placeholder="Your name" className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <textarea required maxLength={2000} rows={5} placeholder="Your message" className={field} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
        <button className="rounded-sm bg-primary px-8 py-3 text-sm uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-85">Send message</button>
      </form>
    </SiteShell>
  );
}
