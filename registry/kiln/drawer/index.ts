// Kiln Drawer: UI SDK Drawer (a sheet from a screen edge: modal dialog, drag and
// fling to close, snap points, Escape, focus return) with Kiln styles.
// See @ui-sdk/vue/docs/components/drawer.md.
//
// UI SDK moves the sheet itself with a spring, in JavaScript. KDrawer passes it
// Kiln's gentle spring (from the tokens) as `physics`; pass your own to override.
// Under reduced motion UI SDK fades the sheet instead of sliding it.
// Leave the content's translate and the backdrop's opacity to UI SDK.
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription, DrawerHandle, DrawerTitle, DrawerTrigger } from "@ui-sdk/vue/drawer"
import { defineComponent, h, mergeProps } from "vue"
import { kilnSheetPhysics } from "../kiln-styled/motion"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "./drawer.css"

export const KDrawer = defineComponent({
  name: "KDrawer",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const physics = kilnSheetPhysics("gentle")
    return () => h(Drawer, mergeProps(physics ? { physics } : {}, attrs), slots)
  },
})
/** Looks like a Kiln button. Pass data-variant to change it (default secondary). */
export const KDrawerTrigger = styled(DrawerTrigger, "k-button", { "data-variant": "secondary" })
export const KDrawerBackdrop = styled(DrawerBackdrop, "k-drawer-backdrop")
export const KDrawerContent = styled(DrawerContent, "k-drawer-content")
/** The grip on a bottom sheet. It is a control: Enter, Space and arrow keys move between snap points. */
export const KDrawerHandle = styled(DrawerHandle, "k-drawer-handle")
export const KDrawerTitle = styled(DrawerTitle, "k-drawer-title")
export const KDrawerDescription = styled(DrawerDescription, "k-drawer-description")
/** Looks like a Kiln button. Pass data-variant to change it (default ghost). */
export const KDrawerClose = styled(DrawerClose, "k-button", { "data-variant": "ghost" })
export const KDrawerFooter = styled("div", "k-drawer-footer")
