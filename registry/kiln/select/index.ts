// Kiln Select: UI SDK Select behavior (combobox + listbox, keyboard, typeahead,
// form value) with Kiln styles. See @ui-sdk/vue/docs/components/select.md.
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/vue/select"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/popup.css"
import "./select.css"

/**
 * Kiln default: virtual focus, as on a native select. Focus stays on the
 * trigger, arrow keys move the highlight, and Tab closes the list and moves on.
 * Pass :virtual-focus="false" to move DOM focus into the list instead.
 */
export const KSelect = styled(Select, "", { virtualFocus: true })
export const KSelectLabel = styled(SelectLabel, "k-select-label")
/** Draws its own chevron, which turns on the snappy spring as the list opens. */
export const KSelectTrigger = styled(SelectTrigger, "k-select-trigger")
export const KSelectValue = styled(SelectValue, "k-select-value")
export const KSelectContent = styled(SelectContent, "k-popup k-select-content")
export const KSelectItem = styled(SelectItem, "k-popup-item k-select-item")
export const KSelectItemIndicator = styled(SelectItemIndicator, "k-popup-indicator")
export const KSelectGroup = SelectGroup
export const KSelectGroupLabel = styled(SelectGroupLabel, "k-popup-group-label")
export const KSelectSeparator = styled(SelectSeparator, "k-popup-separator")
