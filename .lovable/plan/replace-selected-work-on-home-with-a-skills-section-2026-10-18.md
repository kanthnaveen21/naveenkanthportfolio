# Replace "Selected Work" on Home with a Skills section

## What changes
On the home page, the "Selected work" list below the big name is replaced by a **Skills** section. The Work page itself stays unchanged.

## Skills section design
- Heading in the same style: coral dot eyebrow "What I work with", big title "SKILLS".
- Grid of cards (4 across on desktop, 2 on mobile), dark cards with a thin border, coral glow on hover.
- Each card: tool logo image on top, skill name, one-line description.

Skills (from your resume):
1. MS SQL Server / T-SQL — queries, stored procedures, tuning
2. SSRS — paginated & operational reports
3. Power BI — interactive dashboards, DAX
4. SSIS — ETL pipelines from multiple sources
5. Looker Studio — Google-based reporting
6. Data Modelling — star schemas, relationships
7. Excel / Google Sheets — MIS reports, pivots
8. SAP data migration — moving reports to SSRS & Power BI

## Images
Generate a matching set of clean icon images (coral + off-white on transparent) for each skill, so they fit the dark theme (official brand logos are trademarked, so styled icons are used instead).

## Technical details
- Edit `src/routes/index.tsx`: remove the selected-work block, add a `skills` array and grid.
- New icons saved under `src/assets/skills/*.png`, imported directly.
- Keep stats row as-is.
