// Kiln Field: UI SDK Field (label, description, error, validity) with Kiln styles.
// See @ui-sdk/vue/docs/components/field.md.
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import { styled } from "../kiln-styled/styled"
import "./field.css"

export const KField = styled(Field, "k-field")
export const KFieldLabel = styled(FieldLabel, "k-field-label")
export const KFieldDescription = styled(FieldDescription, "k-field-description")
/** Error text. It always carries words, so the error never relies on color alone. */
export const KFieldError = styled(FieldError, "k-field-error")
