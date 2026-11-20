# Mini UI

一个从零手写的 Vue 3 组件库。工程配置已经搭好，组件由你自己写。

## 命令

```bash
npm run dev         # 启动 playground（http://localhost:5300）
npm run build       # 打包到 dist/
npm run type-check  # 类型检查
```

## 目录

```
mini-ui/
├─ index.html                     playground 的入口
├─ vite.config.ts                 dev / build 两套配置（已配好，不用改）
├─ tsconfig.json
├─ src/
│  ├─ index.ts                    库的总出口：引入样式 + 导出组件
│  ├─ components/
│  │  └─ index.ts                 组件汇总（每加一个组件加一行）
│  └─ styles/
│     └─ index.css                CSS 变量（颜色、字号、圆角，可以随便改）
├─ playground/
│  └─ App.vue                     试组件的地方
└─ archive/v1-components/         早先写好的 Button / Input，卡住了可以看
```

---

# 写一个组件的固定流程（六步，每次都一样）

背下来，后面不用再想「从哪开始」。

1. **建目录**：`src/components/xxx/`
2. **写 `types.ts`**：定义 `XxxProps` 接口，每个属性加注释
3. **写 `Xxx.vue`**：
   - `<script setup lang="ts">`
   - `defineOptions({ name: 'MiniXxx' })`
   - `defineProps<XxxProps>()`（要默认值就用 `withDefaults`）
   - `<template>` 写结构
   - `<style scoped>` 写样式
4. **写 `index.ts`**：`export { default as Xxx } from './Xxx.vue'` + 导出类型
5. **在 `src/components/index.ts` 加一行**：`export * from './xxx'`
6. **在 `playground/App.vue` 加演示**，跑 `npm run dev` 看效果

**每次做完跑一遍 `npm run type-check`。** 类型报错现在改，比写完三个组件再改便宜十倍。

---

# 四个阶段（按顺序，别跳）

## 阶段 1：Button

**目标**：一个能用的按钮，支持 4 种类型（默认/主要/危险/文字）、3 种尺寸、禁用、加载中。

**文件**：
```
src/components/button/
├─ types.ts
├─ Button.vue
└─ index.ts
```

**要用到的 API**：
- `withDefaults(defineProps<ButtonProps>(), { ... })` —— 给 props 设默认值
- `computed` —— 算出 class 数组
- `defineEmits<{ click: [e: MouseEvent] }>()` —— 抛出点击事件
- `<slot />` —— 放按钮文字

**结构思路**：
```ts
const classes = computed(() => [
  'mini-button',                    // 基础类
  `mini-button--${props.type}`,     // 类型变体
  `mini-button--${props.size}`,     // 尺寸变体
  { 'is-disabled': props.disabled, 'is-loading': props.loading },
])
```

CSS 分三层写：基础类定默认值，变体类只覆盖差异。

**验收**：
- [ ] 四种 type 颜色不同
- [ ] 三种 size 高度不同
- [ ] disabled 时点不动、鼠标变成禁止符号
- [ ] loading 时显示转圈，且点不动

---

## 阶段 2：Input

**目标**：能双向绑定的输入框，支持 placeholder、disabled、clearable（有内容时出现清空按钮）。

**文件**：`src/components/input/` 下三个，同上。

**要用到的 API**：
- `defineModel<string>({ default: '' })` —— **一行搞定 v-model**
- `computed` —— 算「要不要显示清空按钮」
- `v-if` —— 控制按钮显隐
- `:disabled` / `:placeholder` —— 注意带冒号，才是绑定变量

**关键难点**：
`<input>` 是自闭合标签，**不能有子元素**。要加清空按钮，必须用 `<div>` 把 input 包起来，按钮用 `position: absolute` 定位。

父容器要 `position: relative`，否则按钮会跑到页面角落去。

**验收**：
- [ ] 能输入，v-model 生效（页面上能读到值）
- [ ] 不传 clearable 时没有按钮
- [ ] 有内容时才出现按钮，点一下清空
- [ ] disabled 时按钮不出现、输入框点不动
- [ ] 长文字不钻到按钮下面（padding-right 留位置）

---

## 阶段 3：Tag

**目标**：一个小标签，支持 4 种颜色、3 种尺寸、可关闭。

**为什么加这个**：它比 Button 还简单，**十分钟能写完**。用来验证你的"六步流程"是不是已经形成肌肉记忆。如果 Tag 写起来还是很卡，说明阶段 1 和 2 还没吃透，先别往下走。

**要用到的 API**：
- `defineProps` + `defineEmits`（关闭时抛 `close` 事件）
- `<slot />`
- `v-if` 控制关闭按钮

**验收**：
- [ ] 四种颜色
- [ ] 三种尺寸
- [ ] 点 × 触发 close 事件（在 playground 里 `@close="..."` 能收到）

---

## 阶段 4：Switch

**目标**：开关，点一下切换，带滑动动画。

**要用到的 API**：
- `defineModel<boolean>({ default: false })` —— 布尔值的双向绑定
- `:class` 绑定状态
- CSS `transition` + `transform` —— 圆点滑动
- `:disabled`

**关键难点**：
圆点的滑动不用 JS 算位置，用 CSS 就够了：

```css
.dot { transform: translateX(0); transition: transform 0.2s; }
.is-checked .dot { transform: translateX(18px); }
```

**状态变了 → class 变了 → CSS 过渡自动播**。这是"用 CSS 做动画"而不是"用 JS 做动画"的典型场景。

**验收**：
- [ ] 点击切换，圆点平滑滑过去
- [ ] disabled 时点不动，样式变灰
- [ ] v-model 能正确读到布尔值

---

# 卡住了怎么办

**先自己查 20 分钟**，然后再问。这三个地方能解决大部分问题：

1. **Vue 官方文档**：https://cn.vuejs.org/api/ —— 搜 API 名字，看它的签名和例子
2. **Element Plus 文档**：https://element-plus.org/zh-CN/component/button.html —— 看成熟组件的「属性」表格，照着设计你的 props
3. **`archive/v1-components/`** —— 之前的实现就在那儿，实在卡住了看一眼

**问的时候要说清楚**：
- 我想做什么
- 我写了什么（贴代码）
- 现在什么现象（报错信息 / 控制台输出 / 页面实际长什么样）
- 我猜是什么原因

**别说「不生效」**，那等于让我猜。
