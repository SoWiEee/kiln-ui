// Kiln Autocomplete: UI SDK Autocomplete (suggestions while typing, without
// limiting what can be entered; arrow keys with focus kept in the input) with
// Kiln styles. See @ui-sdk/vue/docs/components/autocomplete.md.
//
// Drawn exactly like KCombobox, whose CSS it reuses: use Autocomplete when any
// text is a valid answer (a search box), Combobox when the answer must be one of
// the items.
import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteStatus,
  AutocompleteTrigger,
} from "@ui-sdk/vue/autocomplete"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/control.css"
import "../kiln-styled/popup.css"
import "../combobox/combobox.css"
import "./autocomplete.css"

export const KAutocomplete = Autocomplete
export const KAutocompleteLabel = styled(AutocompleteLabel, "k-combobox-label")
/** Holds the input with its clear and trigger buttons, drawn as one field. */
export const KAutocompleteControl = styled("div", "k-combobox-control")
export const KAutocompleteInput = styled(AutocompleteInput, "k-control k-combobox-input")
export const KAutocompleteClear = styled(AutocompleteClear, "k-combobox-button k-combobox-clear")
export const KAutocompleteTrigger = styled(AutocompleteTrigger, "k-combobox-button k-combobox-trigger")
/** Kiln default: 4px under the field. */
export const KAutocompleteContent = styled(AutocompleteContent, "k-popup k-combobox-content", { sideOffset: 4 })
export const KAutocompleteList = styled(AutocompleteList, "k-combobox-list")
export const KAutocompleteItem = styled(AutocompleteItem, "k-popup-item k-combobox-item")
export const KAutocompleteItemText = styled(AutocompleteItemText, "k-combobox-item-text")
export const KAutocompleteEmpty = styled(AutocompleteEmpty, "k-combobox-empty")
export const KAutocompleteStatus = styled(AutocompleteStatus, "k-combobox-empty")
export const KAutocompleteGroup = AutocompleteGroup
export const KAutocompleteGroupLabel = styled(AutocompleteGroupLabel, "k-popup-group-label")
export const KAutocompleteSeparator = styled(AutocompleteSeparator, "k-popup-separator")
