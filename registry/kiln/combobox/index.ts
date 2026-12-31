// Kiln Combobox: UI SDK Combobox (an input that filters a list: list
// autocomplete, arrow keys with focus kept in the input, Enter, Escape, form
// value) with Kiln styles. See @ui-sdk/vue/docs/components/combobox.md.
//
// Put the input, clear and trigger in KComboboxControl to draw them as one
// field. Clear and trigger draw Kiln's x and chevron icons, so give them only an
// aria-label in the page's language. The list reuses Select's popup look.
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
} from "@ui-sdk/vue/combobox"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/control.css"
import "../kiln-styled/popup.css"
import "./combobox.css"

export const KCombobox = Combobox
export const KComboboxLabel = styled(ComboboxLabel, "k-combobox-label")
/** Holds the input with its clear and trigger buttons, drawn as one field. */
export const KComboboxControl = styled("div", "k-combobox-control")
export const KComboboxInput = styled(ComboboxInput, "k-control k-combobox-input")
/** Empties the input and the value. Shown only while there is something to clear. */
export const KComboboxClear = styled(ComboboxClear, "k-combobox-button k-combobox-clear")
/** Opens and closes the list. */
export const KComboboxTrigger = styled(ComboboxTrigger, "k-combobox-button k-combobox-trigger")
/** Kiln default: 4px under the field. */
export const KComboboxContent = styled(ComboboxContent, "k-popup k-combobox-content", { sideOffset: 4 })
export const KComboboxList = styled(ComboboxList, "k-combobox-list")
export const KComboboxItem = styled(ComboboxItem, "k-popup-item k-combobox-item")
/** The item's label, with the part that matched the input marked. */
export const KComboboxItemText = styled(ComboboxItemText, "k-combobox-item-text")
/** Draws a check on the selected item. */
export const KComboboxItemIndicator = styled(ComboboxItemIndicator, "k-popup-indicator k-combobox-indicator")
export const KComboboxEmpty = styled(ComboboxEmpty, "k-combobox-empty")
export const KComboboxGroup = ComboboxGroup
export const KComboboxGroupLabel = styled(ComboboxGroupLabel, "k-popup-group-label")
export const KComboboxSeparator = styled(ComboboxSeparator, "k-popup-separator")
