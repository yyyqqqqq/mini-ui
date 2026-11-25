<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted } from 'vue'
import type { Ref } from 'vue'
import type { TabPaneProps } from './types'
defineOptions({ name: 'MiniTabPane' })
const props = defineProps<TabPaneProps>()
const tabs = inject<{
  active: Ref<string>
  addPane: (p: { name: string; label: string; disabled?: boolean }) => void
  removePane: (name: string) => void
}>('tabs')
onMounted(() => {
  tabs?.addPane({ name: props.name, label: props.label, disabled: props.disabled })
})
onUnmounted(() => {
  tabs?.removePane(props.name)
})
const isActive = computed(() => tabs?.active.value === props.name)
</script>

<template>
  <div v-show="isActive" class="mini-tab-pane">
    <slot />
  </div>
</template>

<style scoped>
.mini-tab-pane {
  font-size: 14px;
  color: #1f2937;
  line-height: 1.7;
}
</style>