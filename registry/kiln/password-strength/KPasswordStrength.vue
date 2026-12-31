<script setup lang="ts">
// Kiln Password Strength: a meter and a checklist under a new-password field.
//
// The default rules follow NIST SP 800-63B: length matters, and rules like "one
// capital and one symbol" do not (they produce P@ssw0rd1!). So it asks for 8
// characters at least, rewards 15, and rejects very common passwords. This is a
// hint for the person typing. The server must still check against a list of
// leaked passwords; the short list here cannot.
import { computed } from "vue"
import { KMeter, KMeterIndicator, KMeterLabel, KMeterTrack } from "../meter"
import "./password-strength.css"

export type PasswordRule = { id: string; label: string; test: (value: string) => boolean }

const COMMON = ["password", "passw0rd", "p@ssw0rd", "12345678", "123456789", "1234567890", "qwerty123", "qwertyuiop", "iloveyou", "11111111", "abc12345"]
// Counts characters as a person does: an emoji is one.
const length = (v: string) => [...v].length

const defaultRules: PasswordRule[] = [
  { id: "min", label: "至少 8 個字元", test: (v) => length(v) >= 8 },
  { id: "common", label: "不是常見密碼", test: (v) => !COMMON.some((c) => v.toLowerCase().replace(/[\d\W_]+$/, "") === c || v.toLowerCase() === c) && !/^(.)\1*$/u.test(v) },
  { id: "long", label: "15 個字元以上更安全", test: (v) => length(v) >= 15 },
]

const props = withDefaults(
  defineProps<{
    value: string
    rules?: PasswordRule[]
    label?: string
    /** Words for the levels, from nothing met to everything met. */
    levels?: string[]
    metLabel?: string
    unmetLabel?: string
  }>(),
  { label: "密碼強度", levels: () => ["太弱", "偏弱", "可用", "很好"], metLabel: "已符合", unmetLabel: "未符合" },
)

const results = computed(() =>
  (props.rules ?? defaultRules).map((r) => ({ ...r, met: props.value !== "" && r.test(props.value) })),
)
// The first rule is the floor: while it fails, the password is at the lowest
// level whatever else it meets.
const score = computed(() => {
  if (!results.value[0]?.met) return 0
  const met = results.value.filter((r) => r.met).length
  return results.value.length ? Math.round((met / results.value.length) * 100) : 0
})
const level = computed(() =>
  props.value === "" ? "尚未輸入" : props.levels[Math.round((score.value / 100) * (props.levels.length - 1))],
)
</script>

<template>
  <div class="k-password-strength" data-kiln>
    <KMeter :value="score" :aria-valuetext="level">
      <KMeterLabel>{{ label }}</KMeterLabel>
      <span class="k-bar-value" aria-live="polite">{{ level }}</span>
      <KMeterTrack><KMeterIndicator /></KMeterTrack>
    </KMeter>
    <ul class="k-password-strength-rules">
      <li v-for="rule in results" :key="rule.id" :data-met="rule.met ? '' : undefined">
        <span class="k-password-strength-hidden">{{ rule.met ? metLabel : unmetLabel }}：</span>{{ rule.label }}
      </li>
    </ul>
  </div>
</template>
