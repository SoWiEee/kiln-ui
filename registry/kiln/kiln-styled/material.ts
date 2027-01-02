// Adds the torn-edge SVG filter once and turns it on (--kiln-edge). Without it,
// paper parts keep straight edges.
import "./material.css"

const FILTER = "kiln-edge"

function filterMarkup() {
  return `<svg id="kiln-filters" width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true">
<filter id="${FILTER}" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" result="w"/>
<feTurbulence type="fractalNoise" baseFrequency="0.28" numOctaves="2" seed="3" result="g"/>
<feGaussianBlur in="SourceGraphic" stdDeviation="0.63" result="s"/>
<feDisplacementMap in="s" in2="w" scale="3.6" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feDisplacementMap in="d" in2="g" scale="1.6" xChannelSelector="G" yChannelSelector="R"/>
<feGaussianBlur stdDeviation="0.35"/>
<feComponentTransfer><feFuncA type="linear" slope="2.4" intercept="-0.7"/></feComponentTransfer>
</filter></svg>`
}

function addFilter() {
  if (document.getElementById("kiln-filters")) return
  document.body.insertAdjacentHTML("beforeend", filterMarkup())
  document.documentElement.style.setProperty("--kiln-edge", `url(#${FILTER})`)
}

// Importing this file is enough.
if (typeof document !== "undefined") {
  if (document.body) addFilter()
  else document.addEventListener("DOMContentLoaded", addFilter, { once: true })
}
