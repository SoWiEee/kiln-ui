// Kiln Trigger Menu: UI SDK TriggerMenu (suggestions open at the caret when a
// trigger such as @, / or # is typed; arrow keys, Enter, Escape) with Kiln
// styles. See @ui-sdk/vue/docs/components/trigger-menu.md.
//
// The input is a Kiln text control, the menu a Kiln popup. KTokenInput uses
// these parts for its suggestions.
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuHint,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuItems,
  TriggerMenuList,
  TriggerMenuSeparator,
  TriggerMenuStatus,
} from "@ui-sdk/vue/trigger-menu"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/control.css"
import "../kiln-styled/popup.css"
import "./trigger-menu.css"

export const KTriggerMenu = TriggerMenu
export const KTriggerMenuInput = styled(TriggerMenuInput, "k-control k-trigger-menu-input")
/** Kiln default: 4px from the caret. */
export const KTriggerMenuContent = styled(TriggerMenuContent, "k-popup k-trigger-menu-content", { sideOffset: 4 })
export const KTriggerMenuList = styled(TriggerMenuList, "k-trigger-menu-list")
export const KTriggerMenuItems = TriggerMenuItems
export const KTriggerMenuItem = styled(TriggerMenuItem, "k-popup-item")
export const KTriggerMenuItemIcon = styled(TriggerMenuItemIcon, "k-trigger-menu-item-icon")
export const KTriggerMenuEmpty = styled(TriggerMenuEmpty, "k-trigger-menu-note")
export const KTriggerMenuStatus = styled(TriggerMenuStatus, "k-trigger-menu-note")
export const KTriggerMenuHint = styled(TriggerMenuHint, "k-trigger-menu-note")
export const KTriggerMenuGroup = TriggerMenuGroup
export const KTriggerMenuGroupLabel = styled(TriggerMenuGroupLabel, "k-popup-group-label")
export const KTriggerMenuSeparator = styled(TriggerMenuSeparator, "k-popup-separator")
