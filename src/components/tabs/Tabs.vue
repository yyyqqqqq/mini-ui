<script setup lang="ts">
import { provide, ref } from 'vue'
import type { TabsPane } from './types'
defineOptions({ name: 'MiniTabs' })
const active = defineModel<string>({ default: '' })
const panes = ref<TabsPane[]>([])
function addPane(pane: TabsPane) {
  if (panes.value.some((p) => p.name === pane.name)) return
  panes.value.push(pane)
  if (!active.value) active.value = pane.name     // 第一个自动激活
}
function removePane(name: string) {
  const i = panes.value.findIndex((p) => p.name === name)
  if (i > -1) panes.value.splice(i, 1)
}
provide('tabs', { active, addPane, removePane })
</script>

<template>
  <div class="mini-tabs">
    <div class="mini-tabs__nav">
      <button v-for="pane in panes" :key="pane.name" class="mini-tabs__tab"
        :class="{ 'is-active': active === pane.name }" :disabled="pane.disabled" type="button"
        @click="active = pane.name">
        {{ pane.label }}
      </button>
    </div>

    <div class="mini-tabs__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.mini-tabs__nav {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid #e5e7eb;
}

.mini-tabs__tab {
  padding: 8px 16px;
  font-family: inherit;
  font-size: 14px;
  color: #6b7280;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: all 0.15s ease;
}

.mini-tabs__tab:hover {
  color: #1f2937;
}

.mini-tabs__tab.is-active {
  color: #3b82f6;
  border-bottom-color: #3b82f6;
}

.mini-tabs__tab:disabled {
  color: #d1d5db;
  cursor: not-allowed;
}

.mini-tabs__body {
  padding: 16px 0;
}
</style>