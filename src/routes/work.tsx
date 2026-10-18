import { createFileRoute, redirect } from "@tanstack/react-router";
import { head } from "@/components/site-shell";

export const Route = createFileRoute("/work")({
  head: () => head("Work — Naveen Kanth", "Explore Naveen Kanth's BI career in his continuous portfolio."),
  beforeLoad: () => { throw redirect({ to: "/", hash: "experience", replace: true, statusCode: 301 }); },
});
