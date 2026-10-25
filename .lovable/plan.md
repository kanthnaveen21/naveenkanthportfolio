# Add live Power BI link to the Walmart Retail Analytics project

## What changes
- In the Projects section, the Walmart Retail Analytics project gets a new button, **View live report**, placed first beside the existing "Power BI file" and "Full project · ZIP" buttons.
- Clicking it opens your Power BI report in a new browser tab using the link you gave.
- The Excel project and the rest of the page stay the same.

## Note on who can open it
This link signs people in through your company's Microsoft account, so recruiters without access to that account may see a login screen instead of the report. If you want anyone to view it, use **File > Embed report > Publish to web (public)** in Power BI and send me that link instead. I can swap it in later.

## Technical details
- Add an optional `liveUrl` to the `Project` type in `project-showcase.tsx` and render it as an external-link button (ExternalLink icon, `target="_blank"`, `rel="noopener noreferrer"`).
- Set `liveUrl` on the Walmart entry in `projects-section.tsx`.
