// The two SVG filters Kiln's deckle edge uses (from the Kiln design system's
// bundle.js). CSS can reference a filter only in the same document, so they are
// injected once into <body>. Safe to call many times; does nothing on the server.
const FILTERS =
  '<svg id="kiln-filters" width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true" focusable="false">' +
  '<filter id="kiln-deckle" x="-5%" y="-5%" width="110%" height="110%">' +
  '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="w"/>' +
  '<feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="1" seed="3" result="f"/>' +
  '<feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
  '<feDisplacementMap in="d" in2="f" scale="3.5" xChannelSelector="R" yChannelSelector="G"/></filter>' +
  "</svg>"

export function ensureDeckleFilters(): void {
  if (typeof document === "undefined" || document.getElementById("kiln-filters")) return
  const holder = document.createElement("div")
  holder.innerHTML = FILTERS
  document.body.appendChild(holder.firstChild as Node)
}
