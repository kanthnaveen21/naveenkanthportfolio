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
- Keep editable skill details in a browser-safe data object and render them through one SkillsSection with Radix Dialog, so hover and pinned views share accessible focus and dismissal behavior.
- Render the themed résumé preview in ResumePreview using semantic theme tokens, separately from the original PDF download, so both site themes stay consistent without altering the supplied document.
