// Kiln Tabs: UI SDK Tabs (tabs pattern, arrow keys, Home and End, automatic or
// manual activation) with Kiln styles. See @ui-sdk/vue/docs/components/tabs.md.
//
// Put KTabsIndicator inside KTabsList: an underline that slides to the selected
// tab on the snappy spring. Panels share one grid cell, so the outgoing and the
// incoming panel cross-fade in place instead of stacking.
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab, TabsTabIcon } from "@ui-sdk/vue/tabs"
import { styled } from "../kiln-styled/styled"
import "./tabs.css"

export const KTabs = styled(Tabs, "k-tabs")
export const KTabsList = styled(TabsList, "k-tabs-list")
export const KTabsTab = styled(TabsTab, "k-tabs-tab")
export const KTabsTabIcon = styled(TabsTabIcon, "k-tabs-tab-icon")
export const KTabsIndicator = styled(TabsIndicator, "k-tabs-indicator")
export const KTabsPanel = styled(TabsPanel, "k-tabs-panel")
