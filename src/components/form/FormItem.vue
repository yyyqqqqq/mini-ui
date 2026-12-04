<script setup lang="ts">
import { inject, ref, onMounted } from 'vue'
import type { FormItemProps, FormRules } from './types'

const props = defineProps<FormItemProps>()
const form = inject<{
  model: Record<string, any>
  rules?: FormRules
  labelWidth?: string
  addField: (field: any) => void
}>('form')
const error = ref('')

function isEmpty(value: any): boolean {
  return value === '' || value === undefined || value === null
}

function validate(): boolean {
  if (!props.prop) return true

  const rules = form?.rules?.[props.prop]
  if (!rules || rules.length === 0) return true

  const value = form?.model[props.prop]

  for (const rule of rules) {
    if (rule.required && isEmpty(value)) {
      error.value = rule.message
      return false
    }
    if (rule.validator && !rule.validator(value)) {
      error.value = rule.message
      return false
    }
  }

  error.value = ''
  return true
}

function clearValidate() {
  error.value = ''
}

onMounted(() => {
  form?.addField({
    prop: props.prop ?? '',
    validate,
    clearValidate,
  })
})
</script>


<template>
  <div class="mini-form-item">
    <label class="mini-form-item__label" :style="{ width: form?.labelWidth }">{{ label }}</label>
    <div class="mini-form-item__control">
      <slot />
      <p v-if="error" class="mini-form-item__error">{{ error }}</p>
    </div>
  </div>

</template>

<style scoped>
.mini-form-item {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
}

.mini-form-item__label {
  flex-shrink: 0;
  padding-top: 8px;
  font-size: 14px;
  color: #374151;
  text-align: right;
}

.mini-form-item__control {
  flex: 1;
  min-width: 0;
}

.mini-form-item__error {
  margin: 4px 0 0;
  font-size: 12px;
  color: #ef4444;
}
</style>