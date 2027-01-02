// Kiln Menu: UI SDK Menu (menu button pattern, typeahead, checkbox and radio
// items, submenus) with Kiln styles. See @ui-sdk/vue/docs/components/menu.md.
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@ui-sdk/vue/menu"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/material"
import "../button/button.css"
import "../kiln-styled/popup.css"
import "./menu.css"

export const KMenu = Menu
/** Looks like a Kiln button. Pass data-variant to change it (default secondary). */
export const KMenuTrigger = styled(MenuTrigger, "k-button", { "data-variant": "secondary" })
export const KMenuContent = styled(MenuContent, "k-popup k-menu-content")
/** Pass data-variant="danger" for a destructive item; keep a clear verb in its text. */
export const KMenuItem = styled(MenuItem, "k-popup-item")
export const KMenuCheckboxItem = styled(MenuCheckboxItem, "k-popup-item")
export const KMenuRadioGroup = MenuRadioGroup
export const KMenuRadioItem = styled(MenuRadioItem, "k-popup-item")
export const KMenuItemIndicator = styled(MenuItemIndicator, "k-popup-indicator")
export const KMenuGroup = MenuGroup
export const KMenuGroupLabel = styled(MenuGroupLabel, "k-popup-group-label")
export const KMenuSeparator = styled(MenuSeparator, "k-popup-separator")
/**
 * Submenus. UI SDK keeps a submenu open while the pointer travels diagonally
 * toward it (a safe triangle), so items it crosses on the way don't steal it.
 * The trigger draws Kiln's chevron; put only its label inside.
 */
export const KMenuSub = MenuSub
export const KMenuSubTrigger = styled(MenuSubTrigger, "k-popup-item k-menu-sub-trigger")
export const KMenuSubContent = styled(MenuSubContent, "k-popup k-menu-content")
