<script setup lang="ts">
import { computed, ref } from 'vue'
import type { TableProps } from './types'
defineOptions({ name: 'MiniTable' })
const props = defineProps<TableProps>()
const sortKey = ref('')
const sortOrder = ref<'asc' | 'desc'>('asc')
function toggleSort(key: string) {
  if (sortKey.value !== key) {
    sortKey.value = key
    sortOrder.value = 'asc'
  } else {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  }
}
const sortedData = computed(() => {
  if (!sortKey.value) return props.data
  const key = sortKey.value
  const dir = sortOrder.value === 'asc' ? 1 : -1
  return [...props.data].sort((a, b) => {
    const av = a[key]
    const bv = b[key]
    // 字符串按中文拼音比较
    if (typeof av === 'string' && typeof bv === 'string') {
      return av.localeCompare(bv, 'zh-CN') * dir
    }

    // 数字等其他类型按大小比较
    if (av === bv) return 0
    return av > bv ? dir : -dir
  })
})
</script>

<template>
  <div class="mini-table__wrapper">
    <table class="mini-table">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key" :style="{ width: col.width, textAlign: col.align ?? 'left' }"
            :class="{ 'is-sortable': col.sortable, 'is-sorted': sortKey === col.key }"
            @click="col.sortable && toggleSort(col.key)">
            {{ col.title }}
            <span v-if="col.sortable" class="mini-table__arrow">
              {{ sortKey === col.key ? (sortOrder === 'asc' ? '↑' : '↓') : '↕' }}
            </span>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(row, index) in sortedData" :key="index">
          <td v-for="col in columns" :key="col.key" :style="{ textAlign: col.align ?? 'left' }">
            <slot v-if="$slots[col.slot!]" :name="col.slot" :row="row" />
            <template v-else>{{ row[col.key] }}</template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>


<style scoped>
.mini-table__wrapper {
  width: 100%;
  overflow-x: auto;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.mini-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.mini-table th {
  padding: 10px 14px;
  font-weight: 500;
  color: #6b7280;
  white-space: nowrap;
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
}

.mini-table td {
  padding: 10px 14px;
  color: #1f2937;
  border-bottom: 1px solid #f3f4f6;
}

.mini-table tbody tr:last-child td {
  border-bottom: none;
}

.mini-table tbody tr:hover {
  background: #f9fafb;
}

.mini-table th.is-sortable {
  cursor: pointer;
  user-select: none;
}

.mini-table th.is-sortable:hover {
  color: #1f2937;
}

.mini-table__arrow {
  margin-left: 4px;
  font-size: 11px;
  color: #d1d5db;
}

.mini-table th.is-sortable:hover .mini-table__arrow {
  color: #9ca3af;
}

.mini-table th.is-sorted .mini-table__arrow {
  color: #3b82f6;
}
</style>
