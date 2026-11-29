<script setup lang="ts">
import type { TableProps } from './types'
defineOptions({ name: 'MiniTable' })
defineProps<TableProps>()
</script>

<template>
  <div class="mini-table__wrapper">
    <table class="mini-table">
      <thead>
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            :style="{ width: col.width, textAlign: col.align ?? 'left' }"
          >
            {{ col.title }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(row, index) in data" :key="index">
          <td
            v-for="col in columns"
            :key="col.key"
            :style="{ textAlign: col.align ?? 'left' }"
          >
            {{ row[col.key] }}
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

</style>

