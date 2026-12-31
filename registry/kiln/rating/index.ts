// Kiln Rating: UI SDK Rating (a radio group of stars: arrow keys, half stars,
// a pointer preview, read-only as one image, form value) with Kiln styles. See
// @ui-sdk/vue/docs/components/rating.md.
//
// KRating renders a Kiln star for each item when given no slot. A star fills
// with the accent up to --rating-fill, so half stars need no second icon. Empty
// stars keep a border-strong fill, 3:1 against the page.
import { Rating, RatingItem } from "@ui-sdk/vue/rating"
import { defineComponent, h, mergeProps } from "vue"
import { styled } from "../kiln-styled/styled"
import "./rating.css"

export const KRatingItem = styled(RatingItem, "k-rating-item")
export const KRating = defineComponent({
  name: "KilnRating",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(Rating, mergeProps(attrs, { class: "k-rating", "data-kiln": "" }), {
        default: slots.default ?? (() => h(KRatingItem)),
      })
  },
})
