// Kiln Tree: UI SDK Tree (a hierarchy with expandable branches: arrow keys,
// typeahead, Home and End, * to expand siblings, selection, checkboxes, lazy
// children) with Kiln styles. See @ui-sdk/vue/docs/components/tree.md.
//
// Rows indent by --tree-level. KTreeItemIndicator draws Kiln's chevron, turned
// down while the branch is open. A selected row takes the ink blend and medium
// weight; the current page also gets an accent bar at its start.
import { Tree, TreeGroup, TreeItem, TreeItemCheckbox, TreeItemIndicator, TreeItemLabel, TreeItems } from "@ui-sdk/vue/tree"
import { styled } from "../kiln-styled/styled"
import "../checkbox/checkbox.css"
import "./tree.css"

export { treeFromPaths } from "@ui-sdk/vue/tree"
export const KTree = styled(Tree, "k-tree")
export const KTreeItems = TreeItems
export const KTreeItem = styled(TreeItem, "k-tree-item")
export const KTreeItemLabel = styled(TreeItemLabel, "k-tree-label")
export const KTreeItemIndicator = styled(TreeItemIndicator, "k-tree-indicator")
export const KTreeItemCheckbox = styled(TreeItemCheckbox, "k-checkbox k-tree-checkbox")
export const KTreeGroup = styled(TreeGroup, "k-tree-group")
