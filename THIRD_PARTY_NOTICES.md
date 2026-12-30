# Third-party notices

kiln-ui's own code is under the MIT License (see `LICENSE`). It uses the work
below, which keeps its own license. Most of it is installed from npm; the two
exceptions, a modified copy of UI SDK's stylesheet and Keyline's icon drawings,
are noted where they apply.

## UI SDK

- Packages: `@ui-sdk/core`, `@ui-sdk/vue`
- Source: https://github.com/vercel-labs/ui
- License: Apache License 2.0
- Copyright 2026 Vercel, Inc.

One file is copied and modified: `registry/kiln/kiln-bridge/web.css` is UI SDK's
`dist/web.css`, rewritten by `scripts/build-ui-sdk-theme.mjs` so its selectors
skip Kiln parts. Its header says so and carries the full Apache-2.0 text
(kept in `scripts/LICENSE-ui-sdk.txt`), so the license goes into every project
that installs the `kiln-bridge` item.

If you copy or patch any other UI SDK source into this repository (for example
with `pnpm patch`), keep the Apache-2.0 license text with it, keep its copyright
notice, and mark the files you changed.

## Keyline Icons

- Source: https://keylineicons.com, https://github.com/keyline-icons/keyline-icons
- License: MIT, Copyright (c) 2026 Keyline Icons
- What: the 22 drawings in `packages/tokens/src/icons/`, copied unchanged. The
  tokens build sets their stroke to Kiln's weight and writes them into
  `kiln.css`, whose header carries Keyline's license text.

## Fonts

- Noto Sans TC, Noto Serif TC, Bodoni Moda, through Fontsource
  (`@fontsource-variable/*`), installed from npm by the `kiln-fonts` item.
- License: SIL Open Font License 1.1, included in each package.
