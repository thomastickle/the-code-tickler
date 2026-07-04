# The Code Tickler Website

This document is the top-level design source of truth for the site. Page-specific
documents in this directory refine this baseline for individual routes; they should
not redefine shared theme, shell, `AutoGradientTitle`, eyebrow, or reusable primitive
behavior unless a page intentionally needs an exception.

## Design Hierarchy

- `site.md` defines the shared look, theme, layout rhythm, `AutoGradientTitle` behavior, and reusable visual system.
- `menubar.md`, `theme-switch.md`, and `mobile-nav-drawer.md` define site chrome.
- Page docs such as `home.md`, `projects.md`, `writing.md`, and `contact.md` define route-specific content, composition, data behavior, and exceptions.
- When a repeated pattern appears on multiple pages, promote the rule or primitive here instead of copying it into each page doc.

## Visual Philosophy

The Code Tickler combines practical engineering clarity with a retro-future mindset.
The site should feel technical, durable, and modern without becoming a marketing
landing page or a decorative portfolio toy.

- Prefer clear structure, readable hierarchy, and restrained motion/effects.
- Use retro-future cues through color, glow, grid/star details, and precise surfaces, not through heavy illustration on every page.
- Keep content honest: real projects, planned writing marked as planned, frontend-only forms described by their real behavior, and no fake backend success states.
- Keep pages visually aligned with the menubar and shared shell before adding route-specific flourish.

## Theme

- Angular 21 is the base framework. PrimeNG components are acceptable for app content where they fit, but brand-critical chrome and shared visual primitives may use native Angular markup and CSS.
- PrimeUIX Aura tokens, Tailwind CSS v4 utilities, and `frontend/src/styles.css` shared `site-*` classes are the styling foundation.
- Do not add a parallel theme system. Theme behavior belongs in the existing app theme setup and the theme-switch docs.
- The palette is clean future plus retro-future: near-black navy, restrained light-mode surfaces, cyan, blue, violet, and purple accents.
- Glow is an accent, not a default surface treatment. Use it sparingly around active controls, key icons, and contained visual elements.
- Avoid page-wide mockup backgrounds. Raw/reference assets stay in `sample_&_raw_assets/`; production assets should be limited to brandmarks and app-used assets unless a later art pass promotes more.

## Shared Layout

- Route pages should use the shared `site-page` and `site-shell` structure so margins align with the menubar.
- Page content begins close to the menubar using the same route-hero rhythm as the accepted pages. Do not add a large hero-image-style gap unless the page has a real first-viewport visual that needs it.
- Use page-prefixed classes for route layout (`home-*`, `projects-*`, `writing-*`, `contact-*`) and `site-*` classes for shared visual primitives.
- Body text should use the available page layout width unless a real layout element, panel, rail, or content measure intentionally constrains it.
- Preserve responsive behavior down to a 320px viewport.

## AutoGradientTitle

- Route headings should import the `AutoGradientTitle` component from `frontend/src/app/components/auto-gradient-title`.
- Angular templates use the selector `auto-gradient-title`.
- `AutoGradientTitle` is for headings, not body text.
- On larger screens, `AutoGradientTitle` should take up to roughly 60% of the shared site shell before wrapping.
- If a page layout constrains the heading more tightly, the heading should wrap at that narrower available width.
- On smaller screens, headings can use the full available width.
- When a heading fits in one line, keep it plain. When it wraps, the measured wrapped tail uses the shared gradient text treatment.
- Eyebrows are colored uppercase text only. Do not put eyebrows in boxes.

## Shared Surfaces

- Use `site-*` primitives from `frontend/src/styles.css` for shells, hero text, summaries, glass panels, cards, chips, links, icons, form fields, actions, and empty states.
- Cards are for repeated items, panels, and framed tools. Do not nest page sections inside decorative cards.
- Glass panels should be useful surfaces, not a default wrapper around all content.
- Contained art treatments can use CSS-native gradients, subtle star/noise effects, and grid lines. Keep those effects inside the relevant visual element.
- PrimeIcons are acceptable for page content icons. Menubar, mobile drawer, and theme switch remain PrimeNG-free and follow their own docs.

## Page Refinement Docs

- Home: `docs/frontend/design/home.md`
- Projects: `docs/frontend/design/projects.md`
- Project detail follows the Projects doc unless a dedicated detail doc is added.
- Writing: `docs/frontend/design/writing.md`
- Contact: `docs/frontend/design/contact.md`
- Menubar: `docs/frontend/design/menubar.md`
- Theme switch: `docs/frontend/design/theme-switch.md`
- Mobile navigation drawer: `docs/frontend/design/mobile-nav-drawer.md`
