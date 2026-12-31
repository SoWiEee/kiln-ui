// Kiln Listbox: UI SDK Listbox (an always-visible list for one or several
// choices: arrow keys, typeahead, Shift and Ctrl selection, form value) with
// Kiln styles. See @ui-sdk/vue/docs/components/listbox.md.
//
// A framed list using the popup item look. Selected items draw Kiln's check and
// set their text in medium weight, so the state never rests on color alone.
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
  ListboxItems,
  ListboxSeparator,
} from "@ui-sdk/vue/listbox"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/popup.css"
import "../combobox/combobox.css"
import "./listbox.css"

export const KListbox = styled(Listbox, "k-listbox")
export const KListboxItems = ListboxItems
export const KListboxItem = styled(ListboxItem, "k-popup-item k-listbox-item")
export const KListboxItemIcon = styled(ListboxItemIcon, "k-listbox-item-icon")
/** Draws a check on selected items. */
export const KListboxItemIndicator = styled(ListboxItemIndicator, "k-popup-indicator k-combobox-indicator")
export const KListboxGroup = ListboxGroup
export const KListboxGroupLabel = styled(ListboxGroupLabel, "k-popup-group-label")
export const KListboxSeparator = styled(ListboxSeparator, "k-popup-separator")
