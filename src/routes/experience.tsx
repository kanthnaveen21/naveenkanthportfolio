import { createFileRoute, redirect } from "@tanstack/react-router";
import { head } from "@/components/site-shell";

export const Route = createFileRoute("/experience")({
  head: () => head("Experience — Naveen Kanth", "Explore Naveen Kanth's experience in his continuous portfolio."),
  beforeLoad: () => { throw redirect({ to: "/", hash: "experience", replace: true, statusCode: 301 }); },
});
