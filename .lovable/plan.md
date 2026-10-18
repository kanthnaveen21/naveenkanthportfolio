# Senior Software Engineer Portfolio

Editorial, paper-and-ink portfolio for Naveen with a split-screen layout.

## Design
- Colors: Paper & Ink — off-white #f5f3ee background, #e8e4dd surfaces, #2d2d2d text, #0d0d0d accents. Thin ink rules, no gradients.
- Fonts: Instrument Serif for large headings (italic accents), Work Sans for body text.
- Layout: split screen on desktop. A fixed left panel holds the name, role, short intro, page links and social links. The right side scrolls the content. On phones it stacks into one column.
- Subtle fade-in on scroll, underline hover effects on links.

## Pages
- Home (/): intro statement, a few featured projects, short experience summary.
- Work (/work): project case studies (title, role, stack, outcome).
- Experience (/experience): timeline of roles, plus a skills list grouped by area.
- About (/about): bio, approach, interests.
- Contact (/contact): email, LinkedIn, GitHub, resume link, simple contact form (opens your email app).

## Content
Placeholder text written for a senior software engineer (projects, companies, dates, links). You can send your real details later and I'll swap them in.

## Technical details
- Separate route files for each page, shared split layout in the root route.
- Fonts loaded via link tags; colors as theme tokens in styles.css.
- Unique title/description metadata per page.
- No backend needed.
