<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './types'

defineOptions({ name: 'MiniButton' })

const props = defineProps<ButtonProps>()

const classes = computed(() => [
  'mini-button',
  `mini-button--${props.type ?? 'default'}`,
  `mini-button--${props.size ?? 'medium'}`,
  { 'is-disabled': props.disabled },
])
</script>

<template>
  <button :class="classes" type="button" :disabled="disabled">
    <slot />
  </button>
</template>

<style scoped>
.mini-button {
  height: 34px;
  padding: 0 16px;
  font-family: inherit;
  font-size: 14px;
  color: #1f2937;
  background: #fff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
}

.mini-button--primary {
  color: #fff;
  background: #3b82f6;
  border-color: #3b82f6;
}

.mini-button--danger {
  color: #fff;
  background: #ef4444;
  border-color: #ef4444;
}

.mini-button--text {
  color: #3b82f6;
  background: transparent;
  border-color: transparent;
}

.mini-button--small {
  height: 28px;
  padding: 0 12px;
  font-size: 12px;
}

.mini-button--large {
  height: 40px;
  padding: 0 22px;
  font-size: 16px;
}
.mini-button.is-disabled {
  color: #9ca3af;
  background: #f3f4f6;
  border-color: #d1d5db;
  cursor: not-allowed;
}

</style>
