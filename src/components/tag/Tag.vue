<script setup lang="ts">
import { computed } from 'vue'
import type { TagProps } from './types'
defineOptions({ name: 'MiniTag' })
const props = defineProps<TagProps>()
const classes = computed(() => [
  'mini-tag',
  `mini-tag--${props.type ?? 'default'}`,
  `mini-tag--${props.size ?? 'large'}`,
])
defineEmits<{
  close: []
}>()
</script>

<template>
  <span :class="classes">
    <slot />
    <button v-if="closable"
     class="mini-tag__close" 
     type="button" 
     @click="$emit('close')"
     >
      ×
    </button>
  </span>
</template>


<style scoped>
.mini-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  font-size: 13px;
  line-height: 1.5;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: 4px;
}

/* ---- 四种类型：浅底 + 深字 + 中间色边框 ---- */
.mini-tag--default {
  color: #4b5563;
  background: #f3f4f6;
  border-color: #d1d5db;
}

.mini-tag--primary {
  color: #1d4ed8;
  background: #eff6ff;
  border-color: #bfdbfe;
}

.mini-tag--success {
  color: #047857;
  background: #ecfdf5;
  border-color: #a7f3d0;
}

.mini-tag--warning {
  color: #b45309;
  background: #fffbeb;
  border-color: #fde68a;
}

/* ---- 尺寸：基础类就是 large，只写 small 的差异 ---- */
.mini-tag--small {
  padding: 0 8px;
  font-size: 12px;
}

.mini-tag__close {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  padding: 0;
  font-size: 12px;
  line-height: 1;
  color: inherit;
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  opacity: 0.6;
}

.mini-tag__close:hover {
  opacity: 1;
}
</style>