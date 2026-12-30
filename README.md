# kiln-ui

Vue components in the Kiln 窯色 design system, built on [UI SDK](https://github.com/vercel-labs/ui) behaviors.

- **Behavior** (keyboard, focus, ARIA, popups, pending state) comes from `@ui-sdk/vue`.
- **Look** comes from Kiln tokens: warm palette, Noto Serif TC / Noto Sans TC, soft radii.
- **Motion** comes from named spring presets, compiled to CSS `linear()` easings, off under `prefers-reduced-motion`.

> Components: Button, Dialog, Select, Field, Input, Textarea, Checkbox, Switch, Radio, Toast, Menu, Tooltip. UI SDK is beta and pinned to `0.1.0-beta.26`.

## Use it in a project

The registry is served straight from this repository, so the repository has to be public and the files have to be on `main`.

1. Add components. Each one also adds the Kiln theme file and installs `@ui-sdk/vue` and `@ui-sdk/core`:

   ```bash
   npx shadcn-vue@latest add https://raw.githubusercontent.com/SoWiEee/kiln-ui/main/public/r/button.json
   ```

   Swap `button` for any of: `dialog`, `select`, `field`, `input`, `textarea`, `checkbox`, `switch`, `radio`, `toast`, `menu`, `tooltip`.

   For Toast, place one `KToastRegion` near your app root (give it an `aria-label`), then call `toast()` from anywhere.

2. At the top of your global stylesheet, in this order:

   ```css
   @import "@ui-sdk/core/layer.css";
   @import "./styles/kiln.css";
   ```

3. Load the fonts (Noto Serif TC, Noto Sans TC), using a source that serves them in unicode-range slices. The full CJK files are several MB.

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
apps/playground   Vite app the tests run against
tests             Playwright + axe, normal and reduced motion
```
