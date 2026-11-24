<script setup lang="ts">
import { watch, onMounted, onUnmounted } from 'vue'
import type { ModalProps } from './types'
defineOptions({ name: 'MiniModal' })
const modal = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<ModalProps>(), {
  title: '',
  width: '480px',
  maskClosable: true
})
function close() {
  modal.value = false
}
function handleMaskClick() {
  if (props.maskClosable) close()
}
function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && modal.value) {
    close()
  }
}
watch(modal, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>
<template>
  <Teleport to="body">
    <Transition name="fade">
      <div class="mini-modal__mask" v-if="modal" @click.self="handleMaskClick">
        <div class="mini-modal" :style="{ width }">
          <header class="mini-modal__header">
            <span class="mini-modal__title">{{ title }}</span>
            <button class="mini-modal__close" type="button" @click="close">×</button>
          </header>
          <div class="mini-modal__body">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="mini-modal__footer">
            <slot name="footer" />
          </footer>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>
<style scoped>
.mini-modal__mask {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(0 0 0 / 0.45);
}

.mini-modal {
  display: flex;
  flex-direction: column;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 64px);
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgb(0 0 0 / 0.2);
  overflow: hidden;
}

.mini-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
}

.mini-modal__title {
  font-size: 15px;
  font-weight: 500;
  color: #1f2937;
}

.mini-modal__close {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  font-size: 16px;
  line-height: 1;
  color: #9ca3af;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.mini-modal__close:hover {
  color: #1f2937;
  background: #f3f4f6;
}

.mini-modal__body {
  padding: 20px;
  overflow-y: auto;
  color: #1f2937;
}

/* 入场和离场期间，都要应用过渡 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

/* 入场的起点、离场的终点：透明 */
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.mini-modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 20px;
  border-top: 1px solid #e5e7eb;
}

</style>