// Kiln Carousel: UI SDK Carousel (native scroll snapping, previous and next,
// indicators, optional rotation that pauses on hover and focus) with Kiln
// refinements. See @ui-sdk/vue/docs/components/carousel.md.
//
// A refined component: web.css lays it out in Kiln colors. Kiln draws the step
// buttons with its arrows, the indicators as accent dots, and the focus ring.
// Slides keep the card radius. Rotation should stay off unless the slides are
// decorative: moving content is hard to read. Load kiln-bridge/web.css first.
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPlayToggle,
  CarouselPrevious,
  CarouselViewport,
} from "@ui-sdk/vue/carousel"
import { refined } from "../kiln-styled/styled"
import "../kiln-styled/box.css"
import "./carousel.css"

export const KCarousel = refined(Carousel, "k-carousel")
export const KCarouselViewport = refined(CarouselViewport, "k-carousel-viewport")
export const KCarouselContent = refined(CarouselContent, "k-carousel-content")
export const KCarouselItem = refined(CarouselItem, "k-carousel-item")
/** Draws Kiln's left arrow. Give it an aria-label, like 上一張. */
export const KCarouselPrevious = refined(CarouselPrevious, "k-icon-button k-carousel-step k-carousel-previous")
/** Draws Kiln's right arrow. Give it an aria-label, like 下一張. */
export const KCarouselNext = refined(CarouselNext, "k-icon-button k-carousel-step k-carousel-next")
export const KCarouselIndicatorGroup = refined(CarouselIndicatorGroup, "k-carousel-dots")
export const KCarouselIndicator = refined(CarouselIndicator, "k-carousel-dot")
export const KCarouselPlayToggle = refined(CarouselPlayToggle, "k-carousel-play")
