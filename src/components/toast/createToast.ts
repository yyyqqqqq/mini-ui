import { createApp } from 'vue'
import Toast from './Toast.vue'
import type { ToastProps } from './types'
export function createToast(options: ToastProps) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp(Toast, options)
  app.mount(container)
  const duration = options.duration ?? 2000
  function close() {
    app.unmount()
    container.remove()
  }
  if (duration > 0) {
    setTimeout(close, duration)
  }
  return close
}
