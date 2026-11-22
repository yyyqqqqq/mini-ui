<script setup lang="ts">
import type { SwitchProps } from './types'

defineOptions({ name: 'MiniSwitch' })

const model = defineModel<boolean>({ default: false })

const props = defineProps<SwitchProps>()

const emit = defineEmits<{
  change: [value: boolean]
}>()

function toggle() {
  if (props.disabled) return
  model.value = !model.value
  emit('change', model.value)
}
</script>

<template>
  <button
    class="mini-switch"
    :class="[{ 'is-checked': model }, `mini-switch--${size ?? 'medium'}`]"
    type="button"
    :disabled="disabled"
    @click="toggle"
  >
    <span class="mini-switch__dot" />
  </button>
</template>

<style scoped>
.mini-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 40px;
  height: 22px;
  padding: 2px;
  background: #d1d5db;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.mini-switch.is-checked {
  background: #3b82f6;
}

.mini-switch__dot {
  display: block;
  width: 18px;
  height: 18px;
  background: #fff;
  border-radius: 50%;
  transform: translateX(0);
  transition: transform 0.2s ease;
}

/* 打开时圆点右移 */
.mini-switch.is-checked .mini-switch__dot {
  transform: translateX(18px);
}

.mini-switch:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ---- 小尺寸 ---- */
.mini-switch--small {
  width: 32px;
  height: 18px;
}

.mini-switch--small .mini-switch__dot {
  width: 14px;
  height: 14px;
}

.mini-switch--small.is-checked .mini-switch__dot {
  transform: translateX(14px);
}
</style>
