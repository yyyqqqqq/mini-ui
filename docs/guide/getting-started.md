# 快速开始

## 安装

```bash
npm i mini-ui
```

## 完整引入

```ts
import { createApp } from 'vue'
import MiniUI from 'mini-ui'
import 'mini-ui/dist/style.css'

createApp(App).use(MiniUI).mount('#app')
```

## 按需引入

```vue
<script setup lang="ts">
import { Button, Input } from 'mini-ui'
</script>

<template>
  <Button type="primary">按钮</Button>
  <Input v-model="name" placeholder="请输入" />
</template>
```

## 组件列表

| 组件 | 说明 |
| --- | --- |
| Button | 按钮 |
| Input | 输入框 |
| Tag | 标签 |
| Switch | 开关 |
| Modal | 对话框 |
| Toast | 轻提示 |
| Tabs | 标签页 |
| Select | 选择器 |
| Table | 表格 |
| Form | 表单 |
