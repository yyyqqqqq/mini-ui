<script setup lang="ts">
import { computed } from 'vue'
import type { ToastProps, ToastType } from './types'
defineOptions({ name: 'MiniToast' })
const props = defineProps<ToastProps>()
const classes = computed(() => ['mini-toast', `mini-toast--${props.type ?? 'info'}`])
const iconMap: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  warning: '!',
  info: 'i',
}
const icon = computed(() => iconMap[props.type ?? 'info'])
</script>

<template>
 <div :class="classes">
  <span class="mini-toast__icon">{{ icon }}</span>
  <span class="mini-toast__text">{{ message }}</span>
 </div>
</template>

<style scoped>
.mini-toast {
  position: fixed;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2000;
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 400px;
  padding: 10px 16px;
  font-size: 14px;
  color: #fff;
  background: #374151;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
}

.mini-toast--success {
  background: #10b981;
}

.mini-toast--error {
  background: #ef4444;
}

.mini-toast--warning {
  background: #f59e0b;
}

.mini-toast__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  font-size: 11px;
  line-height: 1;
  background: rgb(255 255 255 / 0.25);
  border-radius: 50%;
}

.mini-toast__text {
  line-height: 1.4;
}

</style>
