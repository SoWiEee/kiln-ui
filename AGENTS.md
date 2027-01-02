# Agent rules for kiln-ui

kiln-ui is a Vue component library: the Kiln design system on top of UI SDK behaviors.
Read this file before changing anything.

## Layout

| Path | What it holds |
| --- | --- |
| `packages/tokens` | `@kiln-ui/tokens`. `src/kiln.tokens.json` is the Kiln palette, copied from the Kiln design system. `src/semantic.json` maps it to the semantic tokens components use. `pnpm build` writes `dist/kiln.css`. |
| `packages/motion` | `@kiln-ui/motion`. Named spring presets, and the CSS `linear()` easings made from them. |
| `registry/kiln/<name>/` | Component source. `shadcn-vue add` copies these files into a project. |
| `registry/kiln/kiln-styled/` | `styled()` and `refined()` wrap a UI SDK part with a Kiln class and default props (see "styled or refined" below). Shared CSS: `popup.css` (Select, Menu panels and items), `choice.css` (labels around Checkbox, Radio, Switch), `control.css` (Input, Textarea), `box.css` (`.k-box` input groups and `.k-icon-button`, which draws `--k-icon`), `bar.css` (Progress and Meter tracks), `icon.css`, `texture.css`. Reuse these before writing new CSS. |
| `registry/kiln/kiln-bridge/` | `web.css` is UI SDK's own stylesheet rebuilt so every selector skips `[data-kiln]`, in Kiln colors through `ui-sdk-theme.css`. It styles raw UI SDK parts and the layout of refined components. `scripts/build-ui-sdk-theme.mjs` writes it; never edit it by hand. |
| `registry.json` | The registry items. `scripts/build-registry.mjs` writes `public/r/*.json` from it. |
| `apps/playground` | Vite app the tests run against, laid out as a component catalog. `src/demos/<name>.vue` holds one demo per registry entry; `src/catalog.ts` lists them in groups with their titles and descriptions (from `registry.json`); `src/DemoBlock.vue` shows each with its install command and its source. `apps/playground/DIRECTION.md` is the catalog's design direction (the unslop pass); read it before changing how the catalog looks. Demos use the Kiln parts (`KField`, not UI SDK's raw `Field`), except the kiln-bridge demo, whose point is the raw parts. Add every new UI SDK entry to `optimizeDeps.include` in `vite.config.ts`, or the dev server reloads mid-test. |
| `tests/` | Playwright tests, one spec per component. |

## Before writing a component

1. Read `registry/node_modules/@ui-sdk/vue/docs/llms.txt`, and follow `registry/node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md`.
2. **Check whether `@ui-sdk/vue` already has it.** The component docs are in `registry/node_modules/@ui-sdk/vue/docs/components/`. Button, Dialog, Select, Combobox, Toast and about 50 more already exist. Wrap the existing one and style it. Write a new primitive with `definePrimitive` only when nothing there fits, and say in the pull request why.
3. To build a new primitive, search `registry/node_modules/@ui-sdk/vue/docs/core.md` by heading, and read `rendering.md` next to it.

## Compound components

- Export each UI SDK part under a `K` name from `registry/kiln/<name>/index.ts`, wrapped with `styled(Part, "k-<name>-<part>")`. Put the CSS in `<name>.css` next to it and import it from `index.ts`.
- A part that looks like a button reuses `../button/button.css` and the `k-button` class, with `data-variant` as a default prop.
- Kiln defaults for behavior go in `styled()`'s defaults (for example `virtualFocus: true` on Select). Document each one in a comment above the export; callers can still override it.

### styled or refined

- `styled(Part, class, defaults)` adds the class and `data-kiln`. `web.css` skips anything with `data-kiln`, so Kiln CSS draws the part alone. Use it by default.
- `refined(Part, class, defaults)` adds the class without `data-kiln`. `web.css` lays the widget out (in Kiln colors) and the Kiln class refines it, winning because `kiln.components` comes after `ui-sdk`. Use it only for widgets whose layout is mostly geometry UI SDK already gets right: Color Picker, Calendar, Date Picker, Carousel, Resizable, Image Cropper. Check `web.css` has rules for the component first (Waterfall has none, so it is `styled`).
- Every Kiln CSS file starts with `@layer ui-sdk, kiln.tokens, kiln.components;` so the layer order holds whichever file loads first.

## Registry folder names

shadcn-vue strips a file's folder when the path contains any alias name from the consumer's `components.json` (`ui`, `lib`, `utils`, `components`, `composables`) as a substring, so `kiln-lib/` lands in the wrong place and breaks relative imports. A folder under `registry/kiln/` must not contain those strings (no `build`, `guide`, `quick`, `library`). After adding an item, install it into a scratch project with `shadcn-vue add` and check where the files land.

## Styling rules

- Use only semantic variables: `--kiln-color-*`, `--kiln-space-*`, `--kiln-radius-*`, `--kiln-text-*`, `--kiln-font-*`, `--kiln-shadow-*`. Never a hex value, never a `--kiln-palette-*` variable, in a component.
- Style state through UI SDK data attributes (`data-disabled`, `data-pending`, `data-starting-style`, `data-ending-style`, and the ones each component's docs list). Do not track state in your own classes.
- Put component CSS in `@layer kiln.components`.
- Every interactive part needs a `:focus-visible` style using `--kiln-color-focus-ring`.
- No Kiln deckle (paper edge) SVG filter on anything that animates. It repaints every frame.
- Checked and on states (checkbox, radio, switch) and bar fills use `--kiln-color-primary` inside a `--kiln-color-fg` edge, as the design system draws them. The primary colour is under 2:1 against the page, so the edge carries the 3:1 that WCAG 1.4.11 needs. Never drop it.
- Paper materials (felt, torn edge) come from `kiln-styled/material.css` and `material.ts` (about 200 KB). Import them only where paper is drawn, put the filter on a `::before` layer, and never animate that layer.
- `section/section.css` is the one file that reads `--kiln-palette-*`: tones are the design system's paper colours and do not change with the theme.
- Never signal an error by color alone. `--kiln-color-danger-text` is close in hue to the brand rust, so an error always carries words (and a mark or icon). `--kiln-color-danger` is a fill and takes `--kiln-color-on-danger` text.
- Popups in the top layer (dialog content) need explicit `position: fixed; inset: 0; margin: auto`. The UI SDK layer resets the native popover inset.
- Hover and press are ink blends: `color-mix(in srgb, var(--kiln-color-fg) var(--kiln-state-hover), <surface>)` (or `--kiln-state-press`). No opacity tricks, no new colors.
- Nested corners are concentric: an inner radius is the outer radius minus the padding between them.
- Invalid fields show a border plus an `inset 0 0 0 1px` shadow, never a wider border, so nothing shifts.
- Icons are Keyline masks: `mask: var(--kiln-icon-<name>)` with `background-color` for the ink. The names are in `packages/tokens/src/icons.json`; add one there (from Keyline, with its license) before using it.
- Body text pairs meet 7:1 (the tokens build checks it). Toast keeps color for errors only; other toasts are neutral. Callout keeps a color per kind (info, tip, warning), each with its icon and words: a toast interrupts, so only an error earns color, while a callout sits in the text and its color helps tell the kinds apart. Decided by the maintainer; do not make them match.
- Prose styles are scoped with `@scope (.k-prose) to (:is([data-kiln], [data-slot]):not(:scope))`, so they stop at any component inside, wrapped or raw.

### Type and touch (from unslop's CJK and signs checklists)

These follow [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, CC BY 4.0, adapted for Traditional Chinese.

- Three weights only: 400 body, 500 for labels and controls, 700 for headings and strong text. No 600, no 800 or 900.
- No `letter-spacing` on Chinese text in components, labels included. The design system tracks its headings; components stay at 0.
- No italic: CJK fonts have none, and the browser slants the glyphs. Use weight or color.
- On `(pointer: coarse)` every target is at least 44px. Kiln parts grow (`min-height`, or `width` and `height` for icon buttons); they can't use web.css's hit-area pseudo-element because their icons live in `::before` and `::after`. `tests/touch.spec.ts` checks the main ones.

## Motion rules

- Transitions use only the named presets: `var(--kiln-duration-<name>) var(--kiln-ease-<name>)` with `gentle`, `snappy` or `bouncy`. Never write spring numbers or a cubic-bezier in a component.
- `gentle` for surfaces (dialogs, popovers, sheets), `snappy` for presses and toggles, `bouncy` at most once per screen.
- Reduced motion sets every duration to `0ms` through the tokens. Do not add a separate override in a component.
- Move things with `translate`, never by animating `left` or `top`. Indicators that UI SDK positions with `--*-left`/`--*-top` variables read them into `translate`. Size changes (`width`, `height`) are allowed only where little or nothing else reflows: an absolutely positioned indicator, a fill inside a fixed-size track (Progress, Meter), a disclosure panel's height (Accordion, Collapsible, Tree), a toast leaving the stack, a File Input row leaving the list (`file-input/leave.ts` holds UI SDK's removal until it has faded), and the Navigation Menu viewport that UI SDK sizes.
- An icon that changes meaning (copy into check, sun into moon, eye into eye-off) swaps with a short blur: `KIconSwap`, or the `.k-icon-swap` rules in `kiln-styled/icon.css` for icons drawn in pseudo-elements. Never snap one mask to another.
- Nothing loops forever, except the OTP caret blink, and that only under `prefers-reduced-motion: no-preference`.
- To change the feel of the whole library, change `packages/motion/src/index.ts` and rebuild. Nowhere else.

## Tokens

- A new color goes in `semantic.json` for both `light` and `dark`, with a pair in `contrast` for every text/background combination it is used in. The tokens build fails when a pair is below its minimum. Do not lower a minimum to make it pass.
- A value that Kiln does not have yet (written as `#...` in `semantic.json`) needs an entry in `additions` saying why.

## Done means

A component is done only when all of these hold:

1. It has a demo in `apps/playground/src/demos/<name>.vue` and an entry in `src/catalog.ts`. Put test ids on the demo freely: the catalog strips `data-testid` from the source it shows.
2. `tests/<name>.spec.ts` covers mouse, keyboard (every key its UI SDK docs list under Accessibility or Tested Behavior), focus visibility, layout that matters (a dialog is centered), and axe in both themes with the component open. Where `@ui-sdk/core/testing` has a pattern for it, call `checkPattern` through `tests/helpers.ts`. Run against the `chromium-reduced-motion` project too.
3. It has an item in `registry.json`, and `pnpm build` has refreshed `public/r/`.
4. `pnpm build && pnpm test` passes.

Test-writing traps already hit here:

- A tooltip opens on keyboard focus only. Reach its trigger with Tab; `locator.focus()` is script focus and leaves it closed.
- Playwright can't press a CJK key: `type()` sends insertText and `press()` rejects it. For typeahead, dispatch a `keydown` with that `key` on the focused element.
- Wait for motion with `settle()` from `tests/helpers.ts`. A canceled transition rejects `animation.finished`, so never wait on those promises directly.
- Role names match by substring: `getByRole("textbox", { name: "搜尋" })` also finds "搜尋練習". Name things on the page so they don't collide, or pass `exact: true`. The page holds several listboxes, so always name the one you mean.
- `locator.focus()` is script focus and doesn't match `:focus-visible` everywhere. For keyboard focus, use `keyboardFocus()` from `tests/helpers.ts` (focus, Shift+Tab, Tab). The first Tab on the page lands on the skip link.
- Measure colors after `settle()`: a hover or state transition still running gives an in-between color.
- `checkPattern(..., "dialog")` assumes a modal dialog. Don't use it on non-modal popups (Popover, Date Picker); test Escape and focus return directly.
- After opening a menu or dialog, call `focusInside()` before `checkPattern`: focus moves in a frame or two later, `settle()` returns at once under reduced motion, and CI is slower than local.
- `checkPattern(..., "menu")` treats a submenu trigger as a menu button and expects Enter on a submenu item to return focus to it. UI SDK closes the whole menu and returns focus to the root button, as the APG menu pattern says. Run the pattern on the root menu and assert the trigger's `aria-haspopup`, `aria-expanded` and `aria-controls` directly.
- Playwright turns on file chooser interception asynchronously; call `page.waitForEvent("filechooser")` before loading the page.
- Before pushing, run new specs with `--repeat-each=3` to catch timing races; CI is slower than local.

Do not mark a test skipped or loosen an assertion to get a green run. If UI SDK behaves differently from its docs, stop and report it.

## Versions

`@ui-sdk/core` and `@ui-sdk/vue` are beta and pinned to an exact version, the same in `registry/package.json`, `apps/playground/package.json` and the `dependencies` of every registry item. Upgrade them all at once, in a pull request of its own, and run the full test suite.

## Repository format: SHA-256

This repository uses SHA-256 git objects, on purpose. Tools that assume SHA-1 fail against it with "mismatched algorithms" or "couldn't find remote ref".

- In GitHub Actions, never use `actions/checkout`. Copy the manual checkout step from `.github/workflows/ci.yml` (`git init --object-format=sha256`, then fetch `github.ref`).
- Before adding any action or tool that clones, fetches or reads commits (deploy, release, changelog bots), check that it supports SHA-256. If it doesn't, say so in the pull request instead of working around it silently.
- Local clones need git 2.42 or newer.
