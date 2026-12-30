// Kiln springs for motion that JavaScript drives (the Drawer's sheet), read from
// the --kiln-spring-<name>-* tokens, so the feel still changes in one place:
// packages/motion. Returns undefined on the server or before the tokens load,
// which leaves UI SDK's own default in place.
export function kilnSheetPhysics(name: "gentle" | "snappy" | "bouncy" = "gentle") {
  if (typeof document === "undefined") return undefined
  const style = getComputedStyle(document.documentElement)
  const response = parseFloat(style.getPropertyValue(`--kiln-spring-${name}-response`))
  const dampingRatio = parseFloat(style.getPropertyValue(`--kiln-spring-${name}-damping-ratio`))
  if (!Number.isFinite(response) || !Number.isFinite(dampingRatio)) return undefined
  return { response, dampingRatio }
}
