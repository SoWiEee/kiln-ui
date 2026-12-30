// Kiln Tooltip: UI SDK Tooltip (opens on hover after a delay and at once on
// focus, Escape, names or describes its trigger) with Kiln styles.
// See @ui-sdk/vue/docs/components/tooltip.md. Plain text only inside.
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/vue/tooltip"
import { styled } from "../kiln-styled/styled"
import "./tooltip.css"

/** Kiln default: opens after 400ms of hover (UI SDK default is 600ms). */
export const KTooltip = styled(Tooltip, "", { delay: 400 })
export const KTooltipTrigger = TooltipTrigger
export const KTooltipContent = styled(TooltipContent, "k-tooltip")
