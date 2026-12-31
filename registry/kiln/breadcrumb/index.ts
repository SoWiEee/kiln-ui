// Kiln Breadcrumb: where this page sits. Plain HTML, so links behave as links.
//
// <KBreadcrumb> (a nav named 麵包屑導覽) > <KBreadcrumbList> > <KBreadcrumbItem>,
// each holding a <KBreadcrumbLink href> or, last, a <KBreadcrumbPage>. The
// separators are drawn in CSS, so screen readers do not read them.
import { styled } from "../kiln-styled/styled"
import "./breadcrumb.css"

export const KBreadcrumb = styled("nav", "k-breadcrumb", { "aria-label": "麵包屑導覽" })
export const KBreadcrumbList = styled("ol", "k-breadcrumb-list")
export const KBreadcrumbItem = styled("li", "k-breadcrumb-item")
export const KBreadcrumbLink = styled("a", "k-breadcrumb-link")
export const KBreadcrumbPage = styled("span", "k-breadcrumb-page", { "aria-current": "page" })
