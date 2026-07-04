# Home Page

## Current Direction

- The home page is intentionally simple while the broader redesign continues page by page.
- Do not render the previous character hero image, floating code cards, featured project cards, skills cards, or contact card on this page for now.
- Keep the first viewport focused on a plain title and a text introduction, using the established menubar and shared site background.
- The home page does not use an eyebrow above the title.

## Content

- Title: `Practical Engineering for Real-World Software.`
- Render `for Real-World Software.` as the gradient second line, matching the title treatment used on other pages.
- Body copy introduces The Code Tickler as Thomas Tickle's home for software projects, technical notes, and practical engineering judgment.
- Keep the body text as an unboxed prose section, not a card or panel.

## Layout

- Use the same `site-page` and `site-shell` structure as the other redesigned routes so page margins align.
- Use the shared `site-hero-title` and `site-gradient-text` primitives where they fit.
- Eyebrows elsewhere on the site should be colored text only, never boxed.
- Keep route-specific CSS focused on spacing, title sizing, and readable text measure.
- Preserve responsive behavior down to a 320px viewport.
