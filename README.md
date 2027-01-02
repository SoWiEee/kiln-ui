# kiln-ui

Vue components in the Kiln 窯色 design system, built on [UI SDK](https://github.com/vercel-labs/ui) behaviors.

- **Behavior** (keyboard, focus, ARIA, popups, pending state) comes from `@ui-sdk/vue`.
- **Look** comes from Kiln tokens: warm palette, Noto Serif TC / Noto Sans TC, soft radii.
- **Motion** comes from named spring presets, compiled to CSS `linear()` easings, off under `prefers-reduced-motion`.

> Every UI SDK component has a Kiln version (Preferences is left out: it is a utility with nothing to draw). UI SDK is beta and pinned to `0.1.0-beta.26`.

| Group | Registry items |
| --- | --- |
| Basics | `button` `icon` `badge` `card` `avatar` `separator` `label` `kbd` |
| Forms | `field` `input` `textarea` `checkbox` `radio` `switch` `select` `combobox` `autocomplete` `number-input` `password-input` `otp-input` `date-input` `time-input` `slider` `segmented-control` `toggle` `rating` `file-input` `token-input` `trigger-menu` `color-picker` `password-strength` |
| Overlays | `dialog` `alert-dialog` `popover` `drawer` `tooltip` `hover-card` `menu` `menubar` `command` |
| Navigation and disclosure | `navigation-menu` `tabs` `accordion` `collapsible` `pagination` `stepper` `toolbar` `tree` `listbox` `header` `toc` `breadcrumb` |
| Feedback | `toast` `callout` `progress` `meter` `skeleton` `empty` |
| Data display | `data-table` `stat` `status` `copy-button` |
| Paper | `section` `point-header` `speech-card` |
| Long-form content | `prose` `timeline` `scroll-area` `carousel` |
| Dates and tools | `calendar` `date-picker` `resizable` `image-cropper` `waterfall` |
| Theme | `kiln-theme` `kiln-fonts` `kiln-styled` `kiln-bridge` |

The playground (`pnpm dev`) shows each one with its install command and source.

## Use it in a project

The registry is served straight from this repository, so the repository has to be public and the files have to be on `main`.

1. Add components. Each one also adds the Kiln theme file and installs `@ui-sdk/vue` and `@ui-sdk/core`:

   ```bash
   npx shadcn-vue@latest add https://raw.githubusercontent.com/SoWiEee/kiln-ui/main/public/r/button.json
   ```

   Swap `button` for any item in the table above. Files land in `src/components/ui/<item>/`.

   For Toast, place one `KToastRegion` near your app root (give it an `aria-label`), then call `toast()` from anywhere.

2. At the top of your global stylesheet, in this order:

   ```css
   @import "@ui-sdk/core/layer.css";
   @import "./components/ui/kiln-bridge/web.css";
   @import "./components/ui/kiln-fonts/fonts.css";
   @import "./styles/kiln.css";
   @import "./components/ui/kiln-bridge/bridge.css";
   ```

   The two `kiln-bridge` lines are needed only if you use a refined component (Calendar, Date Picker, Color Picker, Carousel, Resizable, Image Cropper) or UI SDK parts that Kiln doesn't wrap; installing one of those adds `kiln-bridge` for you. `web.css` is UI SDK's own stylesheet, rebuilt so it leaves Kiln parts alone, and carries its Apache-2.0 license in its header.

3. Fonts come with the theme: `kiln-fonts` installs Noto Sans TC, Noto Serif TC and Bodoni Moda from Fontsource in unicode-range slices, so a page downloads only the characters it uses (the full CJK files are several MB). To self-host instead, drop that import and keep the family names.

Dark theme: set `data-theme="dark"` on `<html>`, or leave it unset to follow the system.

## Develop

```bash
pnpm install
```

```bash
pnpm build
```

```bash
pnpm dev
```

```bash
pnpm exec playwright test
```

`pnpm build` builds the tokens (and fails if any text/background pair is below its contrast minimum), then writes `public/r/`. Commit `public/r/` with your change: it is what `shadcn-vue add` downloads.

Agents: read [`AGENTS.md`](./AGENTS.md) first.

## Layout

```
packages/tokens   Kiln palette + semantic mapping, built to CSS variables
packages/motion   spring presets → CSS linear() easings
registry/kiln     component source, copied into projects by shadcn-vue
apps/playground   component catalog the tests run against (src/demos, src/catalog.ts)
tests             Playwright + axe, normal and reduced motion
```
