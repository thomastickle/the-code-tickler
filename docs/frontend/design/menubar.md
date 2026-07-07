# Menubar

## Overall Guidance

- The menubar is a component that provides navigation and actions for the application.
- It should take up ~90% of the available horizontal space.
- For now, it should sit at the top of the page in normal document flow and scroll away with the page.
- It should be at the top of the page.
- `menubar-example.png` is the desktop visual target, adapted to the site's Angular/Tailwind implementation and existing theme tokens.
- The desktop feel should stay close to the example image: dark glass panel, blue/purple neon edge, brand left, empty center, links and theme control right.
- The menubar chrome is intentionally PrimeNG-free. Use native Angular templates, semantic HTML, and focused CSS for this component family.

## Layout

- The brandmark image should be placed on the left side of the menubar.
- Immediately to the right of the brandmark image should be the text "The Code Tickler".
- The middle of the menubar is empty.
- The right side of the menubar has a set of options which link out to other pages. Use Projects, Writing, and Contact. Do not include About while that content is being folded into the home page.
- Clicking on the brandmark or text "The Code Tickler" should return the user to the home page.
- Do not include Home as a right-side nav item; the brand link is the home affordance.
- The rightmost element should be a compact round adaptive theme button between dark mode and light mode. The site should default to the browser/OS color scheme until the user chooses a theme there.
- Manual theme choices should persist for returning users, then reset to the browser/OS default after 182 days since the user's last visit with that manual preference active.
- The theme button should use action iconography: show a moon while light mode is active to indicate switching to dark mode, and show a sun while dark mode is active to indicate switching to light mode.
- On narrow screens, collapse the page links into a mobile menu button while keeping the brand and theme toggle visible.

## Theme

- The menubar should have a glowing edge / shadow to help differentiate it from the items behind.
- The target feel is a clean future / retro future glass panel with blue and purple neon edges.
- The theme button background should stay quiet and glassy; the color accent belongs primarily on the circular edge and focus/hover states.
- The theme button border should read like the menubar edge: thin, restrained, and mixed from navy/slate through cyan and the site's purple.
- Use CSS-drawn sun and moon glyphs, not icon-font glyphs. The moon is a filled crescent with the bright arc on the left and the cutout opening toward the upper-right.
- Light mode should use a white glass button with a violet/navy moon action icon. Dark mode should use a dark glass button with a warm but restrained sun action icon.

## Implementation Notes

- The menubar component lives at `frontend/src/app/components/menubar`.
- The reusable theme switch lives at `frontend/src/app/components/theme-switch`.
- The mobile drawer lives at `frontend/src/app/components/mobile-nav-drawer`.
- Detailed theme switch API and portability notes live in `docs/frontend/design/theme-switch.md`.
- Detailed mobile drawer notes live in `docs/frontend/design/mobile-nav-drawer.md`.
- Do not use PrimeNG `Button`, `Drawer`, `ToggleSwitch`, or PrimeIcons for menubar chrome. The current implementation uses native buttons, a native dialog-like `aside`, CSS-drawn icons, and the reusable `ThemeSwitch`.
- Use the `ThemeSwitch` component for the theme control. It renders a native accessible `button` with `role="switch"` and stays intentionally custom so it can match the menubar glass/neon theme without PrimeNG generated DOM.
- Keep the control as a round adaptive icon button with no slider track, endpoint icons, or moving thumb.
- Render the current action icon as a CSS shape inside `ThemeSwitch`: moon means switch to dark mode, sun means switch to light mode. Do not require PrimeIcons for the extracted control.
- Persist manual theme preferences under `the-code-tickler-theme` as JSON with `version: 1`, `value: 'dark' | 'light'`, `selectedAt`, and `lastSeenAt`.
- Treat legacy raw `dark` / `light` storage values as valid manual preferences and upgrade them to the JSON shape on the next visit.
- Do not write `the-code-tickler-theme` while the site is using the system/browser default. Only a manual switch interaction should write a preference.
- While no active manual preference exists, resolve the initial theme from `matchMedia('(prefers-color-scheme: dark)')`, fall back to dark when browser APIs are unavailable, and follow live OS color-scheme changes.
- Apply theme classes to `document.documentElement` as `.app-dark` and `.app-light`.
- Reuse `MobileNavDrawer` for collapsed mobile navigation.
