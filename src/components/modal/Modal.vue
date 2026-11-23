<script setup lang="ts">
import type {ModalProps} from './types'
defineOptions({ name: 'MiniModal' })
const modal = defineModel<boolean>({default: false})
const props = withDefaults(defineProps<ModalProps>(), {
  title: '',
  width: '480px',
  maskClosable: true
})
function close(){
  modal.value = false
}
function handleMaskClick() {
  if (props.maskClosable) close()
}
</script>
<template>
  <Teleport to="body">
    <div class="mini-modal__mask" v-if="modal" @click.self="handleMaskClick">
      <div class="mini-modal" :style="{width}">
        <header class="mini-modal_header">
          <span>{{ title }}</span>
          <button class="mini-modal_close" type="button" @click="close">x</button>
        </header>
        <div class="mini-modal_body">
          <slot />
        </div>
      </div>
    </div>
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

</style>