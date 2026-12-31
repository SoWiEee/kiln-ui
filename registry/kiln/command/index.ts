// Kiln Command: UI SDK Command (a search field over a list of commands: arrow
// keys with focus kept in the field, Enter runs, pages of sub-commands,
// shortcuts) with Kiln styles. See @ui-sdk/vue/docs/components/command.md.
//
// Put it in a KDialog for a command palette (Ctrl+K), or inline on a page. The
// list reuses the popup item look; KCommandShortcut draws a keycap.
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItems,
  CommandItemText,
  CommandList,
  CommandPage,
  CommandSeparator,
  CommandShortcut,
  CommandStatus,
} from "@ui-sdk/vue/command"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/popup.css"
import "../combobox/combobox.css"
import "./command.css"

export const KCommand = styled(Command, "k-command")
export const KCommandInput = styled(CommandInput, "k-command-input")
export const KCommandList = styled(CommandList, "k-command-list")
export const KCommandItems = CommandItems
export const KCommandItem = styled(CommandItem, "k-popup-item k-command-item")
export const KCommandItemIcon = styled(CommandItemIcon, "k-command-item-icon")
export const KCommandItemText = styled(CommandItemText, "k-combobox-item-text")
export const KCommandShortcut = styled(CommandShortcut, "k-command-shortcut")
export const KCommandEmpty = styled(CommandEmpty, "k-combobox-empty")
export const KCommandStatus = styled(CommandStatus, "k-combobox-empty")
export const KCommandGroup = CommandGroup
export const KCommandGroupLabel = styled(CommandGroupLabel, "k-popup-group-label")
export const KCommandSeparator = styled(CommandSeparator, "k-popup-separator")
export const KCommandPage = CommandPage
