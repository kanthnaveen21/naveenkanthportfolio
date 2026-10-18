import { createFileRoute, redirect } from "@tanstack/react-router";
import { head } from "@/components/site-shell";

export const Route = createFileRoute("/about")({
  head: () => head("About — Naveen Kanth", "Explore Naveen Kanth's about in his continuous portfolio."),
  beforeLoad: () => { throw redirect({ to: "/", hash: "about", replace: true, statusCode: 301 }); },
});
