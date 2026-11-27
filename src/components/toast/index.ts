import { createToast } from './createToast'

export { default as Toast } from './Toast.vue'
export type { ToastProps, ToastType } from './types'
export { createToast } from './createToast'

export const toast = {
  success: (message: string, duration?: number) =>
    createToast({ type: 'success', message, duration }),
  error: (message: string, duration?: number) =>
    createToast({ type: 'error', message, duration }),
  warning: (message: string, duration?: number) =>
    createToast({ type: 'warning', message, duration }),
  info: (message: string, duration?: number) =>
    createToast({ type: 'info', message, duration }),
}
