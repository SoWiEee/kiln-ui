// Kiln Pagination: UI SDK Pagination (a named nav of page links, the current
// one marked with aria-current, ends disabled at the first and last page; links
// or buttons) with Kiln styles. See @ui-sdk/vue/docs/components/pagination.md.
//
// Page numbers are tabular in the numeral face. The current page is the accent
// fill, as Kiln marks every selection, and carries aria-current, never color alone.
import {
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@ui-sdk/vue/pagination"
import { styled } from "../kiln-styled/styled"
import "./pagination.css"

export { paginationRange } from "@ui-sdk/vue/pagination"
export const KPagination = styled(Pagination, "k-pagination")
export const KPaginationList = styled(PaginationList, "k-pagination-list")
export const KPaginationItem = styled(PaginationItem, "k-pagination-item")
export const KPaginationLink = styled(PaginationLink, "k-pagination-link")
export const KPaginationEllipsis = styled(PaginationEllipsis, "k-pagination-ellipsis")
/** Draws Kiln's left arrow before its text. */
export const KPaginationPrevious = styled(PaginationPrevious, "k-pagination-link k-pagination-step k-pagination-previous")
/** Draws Kiln's right arrow after its text. */
export const KPaginationNext = styled(PaginationNext, "k-pagination-link k-pagination-step k-pagination-next")
export const KPaginationFirst = styled(PaginationFirst, "k-pagination-link k-pagination-step")
export const KPaginationLast = styled(PaginationLast, "k-pagination-link k-pagination-step")
