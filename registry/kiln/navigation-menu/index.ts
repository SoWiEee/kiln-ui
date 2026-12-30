// Kiln Navigation Menu: UI SDK NavigationMenu (a row of site links whose
// triggers open panels; arrow keys between triggers, Escape, panels that resize
// and slide as you move between them) with Kiln styles. See
// @ui-sdk/vue/docs/components/navigation-menu.md.
//
// For a site header. Triggers are flat labels with a chevron; KNavigationMenuIndicator
// is an accent underline that slides to the open trigger or the current page.
// The viewport is a popup surface that animates its size on the gentle spring.
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkIcon,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@ui-sdk/vue/navigation-menu"
import { styled } from "../kiln-styled/styled"
import "./navigation-menu.css"

export const KNavigationMenu = styled(NavigationMenu, "k-nav")
export const KNavigationMenuList = styled(NavigationMenuList, "k-nav-list")
export const KNavigationMenuItem = styled(NavigationMenuItem, "k-nav-item")
export const KNavigationMenuTrigger = styled(NavigationMenuTrigger, "k-nav-trigger")
export const KNavigationMenuContent = styled(NavigationMenuContent, "k-nav-content")
export const KNavigationMenuLink = styled(NavigationMenuLink, "k-nav-link")
export const KNavigationMenuLinkIcon = styled(NavigationMenuLinkIcon, "k-nav-link-icon")
export const KNavigationMenuIndicator = styled(NavigationMenuIndicator, "k-nav-indicator")
/** Kiln default: 8px under the triggers. */
export const KNavigationMenuViewport = styled(NavigationMenuViewport, "k-nav-viewport", { sideOffset: 8 })
