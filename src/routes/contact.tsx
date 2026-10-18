import { createFileRoute, redirect } from "@tanstack/react-router";
import { head } from "@/components/site-shell";

export const Route = createFileRoute("/contact")({
  head: () => head("Contact — Naveen Kanth", "Explore Naveen Kanth's contact in his continuous portfolio."),
  beforeLoad: () => { throw redirect({ to: "/", hash: "contact", replace: true, statusCode: 301 }); },
});
