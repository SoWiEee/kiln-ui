// Kiln Menubar: UI SDK Menubar (a row of menus with one tab stop: arrow keys
// move between menus, and an open menu follows them) with Kiln styles. See
// @ui-sdk/vue/docs/components/menubar.md.
//
// Put KMenu parts inside, with KMenubarTrigger as each menu's trigger: a flat
// label that takes the ink blend on hover and while its menu is open.
import { MenuTrigger } from "@ui-sdk/vue/menu"
import { Menubar } from "@ui-sdk/vue/menubar"
import { styled } from "../kiln-styled/styled"
import "./menubar.css"

export const KMenubar = styled(Menubar, "k-menubar")
export const KMenubarTrigger = styled(MenuTrigger, "k-menubar-trigger")
