<script setup lang="ts">
import { computed } from 'vue'
import type { InputProps } from './types'

defineOptions({ name: 'MiniInput' })

// 双向绑定
const model = defineModel<string>({ default: '' })

// 只调用一次，并接住返回值（后面要访问 props.clearable）
const props = defineProps<InputProps>()

const showClear = computed(
  () => props.clearable && !props.disabled && model.value.length > 0,
)
function clear() {
  model.value = ''
}
</script>

<template>
  <div class="mini-input-wrapper">
    <input
      v-model="model"
      :type="type ?? 'text'"
      class="mini-input"
      :placeholder="placeholder"
      :disabled="disabled"
      :maxlength="maxlength"
    />

    <button v-if="showClear" class="mini-input__clear" type="button" @click="clear">
      ×
    </button>
  </div>
</template>

<style scoped>
.mini-input-wrapper {
  position: relative;
  width: 100%;
}

.mini-input {
  box-sizing: border-box;
  width: 100%;
  height: 34px;
  padding: 0 30px 0 12px;
  font-family: inherit;
  font-size: 14px;
  color: #1f2937;
  background: #fff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  outline: none;
  transition: border-color 0.15s ease;
}

.mini-input::placeholder {
  color: #9ca3af;
}

.mini-input:focus {
  border-color: #3b82f6;
}

.mini-input:disabled {
  color: #9ca3af;
  background: #f3f4f6;
  cursor: not-allowed;
}

.mini-input__clear {
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);

  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  padding: 0;
  font-size: 12px;
  line-height: 1;
  color: #9ca3af;
  background: #e5e7eb;
  border: none;
  border-radius: 50%;
  cursor: pointer;
}

.mini-input__clear:hover {
  color: #fff;
  background: #9ca3af;
}
</style>
