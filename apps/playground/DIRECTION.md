# Playground direction

Written for the unslop pass ([unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, CC BY 4.0). Read it before changing how the catalog looks: a change that doesn't fit these five lines needs a reason.

- **Product:** a catalog where a Vue developer sees each Kiln component working, copies its install command and reads its source.
- **Character:** quiet, warm, careful. It reads like a printed reference you keep open beside the editor, and gets out of the way of the components it shows.
- **World:** a pottery studio's glaze test book: warm paper, brown ink, numbered entries, one ruled line where each chapter starts.
- **Moments:** finding a component in the sidebar, trying it in the preview, copying the command. Each gets one clear response (the current entry marked, the copy button turning into a check) and nothing more.
- **Signature:** the numbered entries under a 2px ink rule per group, in the serif. That rule is the only heavy line on the page; every other edge is a hairline in `--kiln-color-border`.

## Rules that follow from it

- One accent use in the chrome: the current sidebar entry. Color in a preview belongs to the component.
- Chrome icons are 18px Keyline masks in their text's color, never text glyphs like ✕.
- Sidebar rows are 32px with 2px between; a group label sits 24px below the last group and 8px above its first row.
- No hero numbers or tallies: the facts are one caption line.
- At most one entrance on load: none. Motion is reserved for the components and for the two Moments above.
- The paper texture is Kiln's brand surface, kept on purpose; unslop's neutral-surface rule is for apps, and this page is a reference document.
