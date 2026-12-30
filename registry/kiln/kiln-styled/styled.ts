// Gives a UI SDK part (or a plain element) the Kiln class and default props,
// and passes every prop, event, attribute and slot through unchanged. Props the
// caller passes win over the defaults. Behavior stays UI SDK's.
// An empty className adds no class (for parts that render no element).
// Every styled element also gets data-kiln. kiln-bridge/web.css (UI SDK's web.css,
// rebuilt by scripts/build-ui-sdk-theme.mjs) skips those: Kiln styles its own parts.
import { type Component, defineComponent, h, mergeProps } from "vue"

export function styled<T extends Component | string>(
  component: T,
  className: string,
  defaults: Record<string, unknown> = {},
): T extends string ? Component : T {
  const name = typeof component === "string" ? component : (component as { name?: string }).name
  return defineComponent({
    name: `Kiln${name ?? "Part"}`,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () => h(component as Component, mergeProps(defaults, attrs, className ? { class: className, "data-kiln": "" } : {}), slots)
    },
  }) as never
}
