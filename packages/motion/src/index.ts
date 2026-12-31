/**
 * Kiln spring presets.
 *
 * Components may use only these named presets. To change how the whole
 * library feels, change the numbers here; never inline spring values in a
 * component.
 *
 * The spring is a damped harmonic oscillator going from 0 to 1. Its damping
 * ratio is damping / (2 * sqrt(stiffness * mass)): 1 means no overshoot,
 * below 1 means it overshoots and settles.
 */

export interface SpringConfig {
  stiffness: number
  damping: number
  mass: number
}

export const springs = {
  /** Critically damped. Default for surfaces: dialogs, popovers, sheets. */
  gentle: { stiffness: 170, damping: 26, mass: 1 },
  /** Fast, barely overshoots. Presses, toggles, small state changes. */
  snappy: { stiffness: 400, damping: 34, mass: 1 },
  /** Visible overshoot. Use sparingly: one moment of delight per screen. */
  bouncy: { stiffness: 260, damping: 20, mass: 1 },
} as const satisfies Record<string, SpringConfig>

export type SpringName = keyof typeof springs

export interface SampledSpring {
  /** Time until the spring settles, in milliseconds. */
  duration: number
  /** Progress values from 0 to 1 at evenly spaced times. */
  points: number[]
}

/**
 * Simulates a spring from 0 to 1 and samples it evenly in time.
 * The spring counts as settled once it stays within `restDelta` of 1
 * with a speed below `restSpeed`.
 */
export function sampleSpring(
  config: SpringConfig,
  { samples = 48, restDelta = 0.001, restSpeed = 0.01 } = {},
): SampledSpring {
  const { stiffness, damping, mass } = config
  const dt = 1 / 1000
  let x = 0
  let v = 0
  let t = 0
  let settledAt = 0
  const trace: number[] = [0]
  // Hard cap at 10 seconds so a bad config cannot loop forever.
  while (t < 10) {
    const force = -stiffness * (x - 1) - damping * v
    v += (force / mass) * dt
    x += v * dt
    t += dt
    trace.push(x)
    const resting = Math.abs(x - 1) < restDelta && Math.abs(v) < restSpeed
    if (!resting) settledAt = t
    else if (t - settledAt > 0.05) break
  }
  const end = Math.max(1, Math.round(settledAt * 1000))
  const points: number[] = []
  for (let i = 0; i <= samples; i++) {
    const index = Math.min(trace.length - 1, Math.round((i / samples) * end))
    points.push(i === samples ? 1 : trace[index])
  }
  return { duration: end, points }
}

/** A CSS `linear()` easing that follows the spring. */
export function springEasing(config: SpringConfig): string {
  const { points } = sampleSpring(config)
  return `linear(${points.map((p) => round(p)).join(", ")})`
}

/** Settle time of the spring in milliseconds. */
export function springDuration(config: SpringConfig): number {
  return sampleSpring(config).duration
}

/**
 * The same spring as a period and a damping ratio, the form UI SDK's sheet
 * physics (Drawer) takes. response = 2π·sqrt(mass / stiffness) seconds.
 */
export function springPhysics(config: SpringConfig): { response: number; dampingRatio: number } {
  const { stiffness, damping, mass } = config
  return {
    response: round(2 * Math.PI * Math.sqrt(mass / stiffness)),
    dampingRatio: round(damping / (2 * Math.sqrt(stiffness * mass))),
  }
}

/** True when the user asked the system to reduce motion. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function round(value: number): number {
  return Math.round(value * 10000) / 10000
}
