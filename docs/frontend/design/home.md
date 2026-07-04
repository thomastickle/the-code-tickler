# Home Page

## Current Direction

- The home page is intentionally simple while the broader redesign continues page by page.
- Do not render the previous character hero image, floating code cards, featured project cards, skills cards, or contact card on this page for now.
- Keep the first viewport focused on a plain title and a text introduction, using the established menubar and shared site background.
- The home page uses a plain `Home` eyebrow above the title. Keep it as colored text only, not a boxed label.

## Content

- Title: `Practical Engineering for Real-World Software.`
- Route hero titles use `app-auto-gradient-title`. Keep the full title as normal text when it fits in the available title width; when the title wraps, the measured wrapped tail renders with the shared gradient text treatment.
- Home intro copy:
  - `The future is easier to build when you understand what came before it.`
  - `The Code Tickler is about finding the useful pieces in old systems, proven patterns, strange constraints, modern tools, and half-working ideas, then combining them into something better.`
  - `It is practical engineering with a retro-future mindset: understand the machine, keep what still works, fix what gets in the way, and shape software that can keep moving forward.`
- Keep the body text as an unboxed prose section, not a card or panel.

## Layout

- Use the same `site-page` and `site-shell` structure as the other redesigned routes so page margins align.
- Keep the home shell's top spacing aligned with the other redesigned route heroes; do not add a large hero-image-style gap below the menubar.
- Let body copy use the available page layout width unless another page element explicitly constrains it.
- Route hero titles should take up to roughly 60% of the shared site shell on larger screens before wrapping. If a route layout constrains the title more tightly, the title should wrap at that narrower available width. On smaller screens, titles can use the full available width.
- Use the shared `site-hero-title` and `site-gradient-text` primitives through `app-auto-gradient-title` for route hero headings.
- Eyebrows elsewhere on the site should be colored text only, never boxed.
- Keep route-specific CSS focused on spacing, title sizing, and readable text measure.
- Preserve responsive behavior down to a 320px viewport.
