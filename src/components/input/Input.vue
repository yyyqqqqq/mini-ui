<script setup lang="ts">
import type { InputProps } from './types'
defineOptions({ name: 'MiniInput' })
//实现双向绑定
const model = defineModel<string>({ default: '' })
defineProps<InputProps>()
</script>

<template>
  
</template>

<style scoped></style>