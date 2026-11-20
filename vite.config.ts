import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig(({ command }) => {
  // ---- 开发：跑 playground，边写边看 ----
  if (command === 'serve') {
    return {
      plugins: [vue()],
      resolve: {
        alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
      },
      server: { port: 5300 },
    }
  }

  // ---- 构建：打成组件库 ----
  return {
    plugins: [
      vue(),
      dts({
        include: ['src/**/*.ts', 'src/**/*.vue'],
        outDir: 'dist',
        tsconfigPath: './tsconfig.json',
      }),
    ],
    build: {
      lib: {
        entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        name: 'MiniUI',
        fileName: 'mini-ui',
        formats: ['es'],
      },
      rollupOptions: {
        // 把 vue 排除掉，使用方的 vue 才是同一个实例
        external: ['vue'],
        output: {
          globals: { vue: 'Vue' },
          // 样式单独抽成 mini-ui.css，名字固定好写进 exports
          assetFileNames: (info) =>
            info.names?.[0]?.endsWith('.css') ? 'mini-ui.css' : '[name].[ext]',
        },
      },
    },
  }
})
