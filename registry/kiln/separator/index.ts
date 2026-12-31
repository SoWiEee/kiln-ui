// Kiln Separator: UI SDK Separator (announced with its orientation, never
// focusable) as a Kiln hairline. See @ui-sdk/vue/docs/components/separator.md.
import { Separator } from "@ui-sdk/vue/separator"
import { styled } from "../kiln-styled/styled"
import "./separator.css"

export const KSeparator = styled(Separator, "k-separator")
