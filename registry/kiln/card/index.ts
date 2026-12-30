// Kiln Card: content on a paper sheet, separated from the page by the light
// difference between surface and page, not by a shadow (Kiln: 「靠色底 vs 白卡
// 的明暗差做層次，幾乎不用陰影」). A plain container: no UI SDK part.
//
// texture="deckle" gives the sheet Kiln's torn-paper edge (template A). Use it on
// static cards only; it is off by default because Kiln's B and C templates, which
// the light and dark themes follow, use straight edges.
import { defineComponent, h, onMounted, type PropType } from "vue"
import { styled } from "../kiln-styled/styled"
import "../kiln-styled/texture.css"
import { ensureDeckleFilters } from "./deckle"
import "./card.css"

export const KCard = defineComponent({
  name: "KCard",
  inheritAttrs: false,
  props: {
    /** The element to render: article for standalone content, section, li, or div. */
    as: { type: String, default: "div" },
    texture: { type: String as PropType<"deckle" | undefined>, default: undefined },
  },
  setup(props, { attrs, slots }) {
    onMounted(() => {
      if (props.texture === "deckle") ensureDeckleFilters()
    })
    return () =>
      h(
        props.as,
        { ...attrs, class: ["k-card", attrs.class], "data-kiln": "", "data-texture": props.texture },
        slots.default?.(),
      )
  },
})
export const KCardTitle = styled("h3", "k-card-title")
export const KCardDescription = styled("p", "k-card-description")
/** Media at the top of a card. Its corners follow the card's, less the padding. */
export const KCardMedia = styled("div", "k-card-media")
export const KCardFooter = styled("div", "k-card-footer")
