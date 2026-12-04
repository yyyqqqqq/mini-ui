import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Mini UI',
  description: '一个 Vue 3 组件库，10 个组件，TypeScript 编写',
  lang: 'zh-CN',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/getting-started' },
      { text: '组件', link: '/components/button' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [{ text: '快速开始', link: '/guide/getting-started' }],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Tag 标签', link: '/components/tag' },
            { text: 'Switch 开关', link: '/components/switch' },
          ],
        },
        {
          text: '反馈组件',
          items: [
            { text: 'Modal 对话框', link: '/components/modal' },
            { text: 'Toast 轻提示', link: '/components/toast' },
          ],
        },
        {
          text: '数据展示',
          items: [
            { text: 'Tabs 标签页', link: '/components/tabs' },
            { text: 'Table 表格', link: '/components/table' },
          ],
        },
        {
          text: '表单',
          items: [
            { text: 'Select 选择器', link: '/components/select' },
            { text: 'Form 表单', link: '/components/form' },
          ],
        },
      ],
    },

    outline: { level: [2, 3], label: '本页目录' },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
  },
})
