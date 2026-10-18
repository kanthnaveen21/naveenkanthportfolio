import { createFileRoute, redirect } from "@tanstack/react-router";
import { head } from "@/components/site-shell";

export const Route = createFileRoute("/projects")({
  head: () => head("Projects — Naveen Kanth", "Explore Naveen Kanth's projects in his continuous portfolio."),
  beforeLoad: () => { throw redirect({ to: "/", hash: "projects", replace: true, statusCode: 301 }); },
});
