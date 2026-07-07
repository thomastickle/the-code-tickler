# Theme Switch

`ThemeSwitch` is the reusable round adaptive dark/light button used by the menubar. It is intentionally independent of PrimeNG and PrimeIcons so it can be copied into another Angular project with minimal dependencies.

## Location

- Component: `frontend/src/app/components/theme-switch`
- Selector: `app-theme-switch`

## API

- `[checked]`: boolean. `true` means dark mode is active.
- `(checkedChange)`: emits the next boolean value when the user toggles the switch.
- `[checkedActionLabel]`: accessible action label used when `checked` is `true`; defaults to `Switch to light mode`.
- `[uncheckedActionLabel]`: accessible action label used when `checked` is `false`; defaults to `Switch to dark mode`.

## Usage

Use `ThemeSwitch` as a controlled component. The parent owns the state and handles persistence or document-level theme classes.

```html
<app-theme-switch [checked]="darkMode()" (checkedChange)="setDarkMode($event)" />
```

```ts
protected readonly darkMode = signal(true)

protected setDarkMode(isDark: boolean): void {
  this.darkMode.set(isDark)
}
```

## Theme Ownership

- `ThemeSwitch` does not read storage, call `matchMedia`, or apply document classes.
- The menubar owns `.app-dark` / `.app-light`, the `the-code-tickler-theme` localStorage key, and browser/OS defaulting.
- With no active manual preference, the menubar follows `prefers-color-scheme` and does not write storage.
- Manual choices are stored as JSON with `version`, `value`, `selectedAt`, and `lastSeenAt`, and expire after 182 days since `lastSeenAt`.
- Legacy raw `dark` / `light` values remain valid and are upgraded by the menubar on the next visit.

## Visual Contract

- The control is a circular native `button` with `role="switch"`, stable dimensions, and no slider track, endpoint icons, or moving thumb.
- The visual convention is adaptive and action-oriented: unchecked/light mode shows a moon to indicate switching to dark mode; checked/dark mode shows a sun to indicate switching to light mode.
- The button should be at least `2.75rem` by `2.75rem` at supported viewport widths and should currently align with the menubar mobile menu button target (`2.85rem` square).
- Use a quiet glass background, thin border, and masked circular edge accent that matches the menubar's cyan/purple neon edge without adding layout-shifting effects.
- Sun and moon are CSS shapes, not icon-font glyphs.
- The moon is a filled crescent with the bright arc on the left and the cutout opening toward the upper-right.
- Hover, active, and focus-visible states may change color, shadow, or transform subtly, but must not change width, height, padding, border width, or neighboring layout.

## Styling

Tune the component through CSS custom properties on `app-theme-switch` rather than editing component internals first. Important variables include:

- `--theme-switch-size`
- `--theme-switch-bg`
- `--theme-switch-border-color`
- `--theme-switch-icon-color`
- `--theme-switch-edge-accent`
- `--theme-switch-shadow`
- `--theme-switch-hover-bg`
- `--theme-switch-focus-shadow`
- `--theme-switch-moon-cutout`

If the component is copied into another project, preserve the native `button role="switch"` behavior and the `checked` / `checkedChange` controlled API.
