// Kiln Skeleton: a placeholder in the shape of content that is still loading.
// It is still: Kiln has no looping motion. It is hidden from assistive
// technology, so set aria-busy="true" on the region that is loading and say
// what is loading in words. Size it with CSS (width, height).
// Shapes: text (default, one line), block, circle.
import { styled } from "../kiln-styled/styled"
import "./skeleton.css"

export const KSkeleton = styled("div", "k-skeleton", { "data-shape": "text", "aria-hidden": "true" })
