<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './types'
defineOptions({ name: 'MiniButton' })
const props = defineProps<ButtonProps>()
const classes = computed(() => [
  'mini-button',
  `mini-button--${props.type ?? 'default'}`,
  `mini-button--${props.size ?? 'medium'}`,
  { 'is-disabled': props.disabled, 'is-loading': props.loading },
])
</script>

<template>
  <button :class="classes" type="button" :disabled="disabled || loading">
    <span v-if="loading" class="mini-button__spinner" />
    <slot />
  </button>
</template>

<style scoped>
.mini-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 16px;
  font-family: inherit;
  font-size: 14px;
  color: #1f2937;
  background: #fff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;

  /* 方案 B：弹性回弹 */
  transition:
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
    background-color 0.15s,
    border-color 0.15s;
}

/* 按下：快速缩小（0.06s 很短，手感是「瞬间」的） */
.mini-button:active:not(:disabled) {
  transform: scale(0.94);
  transition-duration: 0.06s;
}

/* 悬停：各类型轻微加深 */
.mini-button:hover:not(:disabled) {
  border-color: #9ca3af;
}

.mini-button--primary:hover:not(:disabled) {
  background: #2563eb;
  border-color: #2563eb;
}

.mini-button--danger:hover:not(:disabled) {
  background: #dc2626;
  border-color: #dc2626;
}

.mini-button--text:hover:not(:disabled) {
  background: #eff6ff;
}

/* 类型 */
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

/* 尺寸 */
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

/* 禁用 */
.mini-button.is-disabled {
  color: #9ca3af;
  background: #f3f4f6;
  border-color: #d1d5db;
  cursor: not-allowed;
}

/* 加载中的转圈 */
.mini-button__spinner {
  width: 12px;
  height: 12px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: mini-spin 0.8s linear infinite;
}

@keyframes mini-spin {
  to {
    transform: rotate(360deg);
  }
}

/* 无障碍：系统开启「减少动效」时全部关掉 */
@media (prefers-reduced-motion: reduce) {
  .mini-button {
    transition: none;
  }
  .mini-button:active:not(:disabled) {
    transform: none;
  }
}


</style>
