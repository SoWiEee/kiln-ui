// Shared by Kiln Date Input and Time Input: a root that renders each segment
// UI SDK gives it as a Kiln segment, unless the caller passes a default slot.
import { type Component, defineComponent, h, mergeProps } from "vue"
import { styled } from "../kiln-styled/styled"

type Segment = { key: string; editable: boolean }

export const segmented = {
  part(component: Component) {
    return styled(component, "k-segment")
  },
  root(component: Component, segment: Component, className: string) {
    return defineComponent({
      name: `Kiln${(component as { name?: string }).name ?? "Segmented"}`,
      inheritAttrs: false,
      setup(_, { attrs, slots }) {
        return () =>
          h(component, mergeProps(attrs, { class: `k-box k-segmented-field ${className}`, "data-kiln": "" }), {
            default:
              slots.default ??
              (({ state }: { state: { segments: Segment[] } }) =>
                state.segments.map((s) => h(segment, { key: s.key, segment: s }))),
          })
      },
    })
  },
}
