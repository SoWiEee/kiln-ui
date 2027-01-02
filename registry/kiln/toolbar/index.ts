// Kiln Toolbar: UI SDK Toolbar (one tab stop, arrow keys between buttons,
// toggles, menus and fields) with Kiln styles. See @ui-sdk/vue/docs/components/toolbar.md.
//
// A strip on the paper surface with a hairline edge. Buttons are ghost Kiln
// buttons; put KToggle and KToggleGroup in it for pressed states. Corners are
// concentric: the strip's radius is a button's plus the strip's padding.
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from "@ui-sdk/vue/toolbar"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "../kiln-styled/control.css"
import "./toolbar.css"

export const KToolbar = styled(Toolbar, "k-toolbar")
/** A small ghost Kiln button. */
export const KToolbarButton = styled(ToolbarButton, "k-button", { "data-variant": "ghost", "data-size": "sm" })
export const KToolbarLink = styled(ToolbarLink, "k-toolbar-link")
export const KToolbarInput = styled(ToolbarInput, "k-control k-toolbar-input")
export const KToolbarGroup = styled(ToolbarGroup, "k-toolbar-group")
export const KToolbarSeparator = styled(ToolbarSeparator, "k-toolbar-separator")
