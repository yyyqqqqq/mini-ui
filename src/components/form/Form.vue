<script setup lang="ts">
import { provide } from 'vue';
import type { FormProps } from './types'
defineOptions({ name: 'MiniForm' })
const props = defineProps<FormProps>()

const fields: any[] = []

function addField(field: any) {
  fields.push(field)
}

provide('form', {
  model: props.model,
  rules: props.rules,
  labelWidth: props.labelWidth,
  addField,
})

async function validate(): Promise<boolean> {
  const results = await Promise.all(fields.map((f) => f.validate()))
  return results.every(Boolean)
}

defineExpose({ validate })

</script>


<template>
<form class="mini-form" @submit.prevent>
    <slot />
  </form>

</template>

<style scoped>
.mini-form {
  width: 100%;
}

</style>