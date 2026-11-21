<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Render the portfolio as ordered anchor sections on the index route; legacy published routes redirect to their corresponding section so old links remain usable.
- Keep project carousels and downloads in the shared ProjectShowcase component so the supplied assets have one presentation implementation.
- Use native CSS smooth scrolling and IntersectionObserver section tracking; avoid a second scroll engine that overrides native anchor behavior.
- Keep editable skill details in a browser-safe data object and render static cards through one auto-scrolling SkillsSection, so skill content has one presentation implementation without popup interactions.
- Show the WelcomeScreen as a full-screen overlay on the index route that stays until the visitor clicks one of its buttons, so the portfolio stays one anchor page behind it.
- Use shared editorial surface tokens for contrasting portfolio bands and photo-backed introductions; keep the reference-inspired styling separate from content and interaction logic.
- Use a separate transparent portrait asset for the welcome gradient, leaving the original portfolio photo unchanged so welcome-only styling stays isolated.
