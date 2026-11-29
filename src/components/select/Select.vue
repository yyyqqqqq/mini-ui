<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { SelectProps, SelectOption } from './types'
defineOptions({ name: 'MiniSelect' })
const props = defineProps<SelectProps>()
const model = defineModel<string | number>()
const open = ref(false)
const wrapper = ref<HTMLElement>()
const selectedOption = computed(() =>
  props.options.find((o) => o.value === model.value),
)

function select(option: SelectOption) {
  if (option.disabled) return
  model.value = option.value
  open.value = false
}

function handleClickOutside(e: MouseEvent) {
  if (!open.value) return
  if (wrapper.value?.contains(e.target as Node)) return
  open.value = false
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div class="mini-select" ref="wrapper">
    <button class="mini-select__trigger" type="button" :disabled="disabled" @click="open = !open">
      <span :class="{ 'is-placeholder': !selectedOption }">
        {{ selectedOption?.label ?? placeholder ?? '请选择' }}
      </span>
      <span class="mini-select__arrow" :class="{ 'is-open': open }">▾</span>
    </button>
    <ul v-show="open" class="mini-select__dropdown">
      <li v-for="option in options" :key="option.value" class="mini-select__option" :class="{
        'is-selected': option.value === model,
        'is-disabled': option.disabled,
      }" @click="select(option)">
        {{ option.label }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.mini-select {
  position: relative;
  display: inline-block;
  min-width: 180px;
}

.mini-select__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  height: 34px;
  padding: 0 12px;
  font-family: inherit;
  font-size: 14px;
  color: #1f2937;
  text-align: left;
  background: #fff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
}

.mini-select__trigger:disabled {
  opacity: 0.6;
  background: #f9fafb;
  cursor: not-allowed;
}

.mini-select__trigger .is-placeholder {
  color: #9ca3af;
}

.mini-select__arrow {
  font-size: 12px;
  color: #9ca3af;
  transition: transform 0.2s ease;
}

.mini-select__arrow.is-open {
  transform: rotate(180deg);
}

.mini-select__dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 100;
  max-height: 240px;
  margin: 0;
  padding: 4px;
  overflow-y: auto;
  list-style: none;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.1);
}

.mini-select__option {
  padding: 8px 10px;
  font-size: 14px;
  color: #1f2937;
  border-radius: 4px;
  cursor: pointer;
}

.mini-select__option:hover {
  background: #f3f4f6;
}

.mini-select__option.is-selected {
  color: #3b82f6;
  background: #eff6ff;
}

.mini-select__option.is-disabled {
  color: #d1d5db;
  cursor: not-allowed;
}
</style>