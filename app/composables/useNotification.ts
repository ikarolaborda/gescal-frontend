/**
 * Notification Composable
 *
 * Composable for showing toast notifications to users
 */

import type { ToastNotification } from '~/types/global'

export interface UseNotificationReturn {
  notifications: ComputedRef<ToastNotification[]>
  showNotification: (notification: Omit<ToastNotification, 'id'>) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
  success: (message: string, title?: string) => void
  error: (message: string, title?: string) => void
  warning: (message: string, title?: string) => void
  info: (message: string, title?: string) => void
}

/**
 * Notification management
 */
export function useNotification(): UseNotificationReturn {
  const uiStore = useUIStore()

  const showNotification = (notification: Omit<ToastNotification, 'id'>) => {
    uiStore.addNotification(notification)
  }

  const removeNotification = (id: string) => {
    uiStore.removeNotification(id)
  }

  const clearNotifications = () => {
    uiStore.clearNotifications()
  }

  // Convenience methods
  const success = (message: string, title?: string) => {
    showNotification({
      type: 'success',
      title: title || 'Sucesso',
      message,
    })
  }

  const error = (message: string, title?: string) => {
    showNotification({
      type: 'error',
      title: title || 'Erro',
      message,
    })
  }

  const warning = (message: string, title?: string) => {
    showNotification({
      type: 'warning',
      title: title || 'Aviso',
      message,
    })
  }

  const info = (message: string, title?: string) => {
    showNotification({
      type: 'info',
      title: title || 'Informação',
      message,
    })
  }

  return {
    notifications: computed(() => uiStore.allNotifications),
    showNotification,
    removeNotification,
    clearNotifications,
    success,
    error,
    warning,
    info,
  }
}
