import { checkPattern } from "@ui-sdk/core/testing"
import { createApp } from "vue"
import App from "./App.vue"
import "./styles.css"

// Tests call UI SDK's own ARIA pattern checks through this hook.
;(window as unknown as { __checkPattern: typeof checkPattern }).__checkPattern = checkPattern

createApp(App).mount("#app")
