// Kiln Avatar: UI SDK Avatar (an image with a fallback while it loads or fails)
// with Kiln styles. See @ui-sdk/vue/docs/components/avatar.md.
//
// data-size="sm" | "md" (default) | "lg". The fallback is initials on the muted
// surface, set in the numeral face so Latin initials read like Kiln's figures.
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/vue/avatar"
import { styled } from "../kiln-styled/styled"
import "./avatar.css"

export const KAvatar = styled(Avatar, "k-avatar")
export const KAvatarImage = styled(AvatarImage, "k-avatar-image")
export const KAvatarFallback = styled(AvatarFallback, "k-avatar-fallback")
