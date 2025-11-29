/**
 * UI Store
 *
 * Pinia store for managing UI state (sidebar, theme, notifications, modals, loading)
 */

import { defineStore } from 'pinia'
import type { UIState, ToastNotification } from '~/types/global'

export const useUIStore = defineStore('ui', {
  state: (): UIState => ({
    sidebarOpen: true,
    theme: 'light',
    locale: 'pt-BR',
    notifications: [],
    modals: {},
    loading: {},
  }),

  getters: {
    /**
     * Check if sidebar is open
     */
    isSidebarOpen: (state): boolean => state.sidebarOpen,

    /**
     * Get current theme
     */
    currentTheme: (state): 'light' | 'dark' | 'auto' => state.theme,

    /**
     * Get current locale
     */
    currentLocale: (state): string => state.locale,

    /**
     * Get all notifications
     */
    allNotifications: (state): ToastNotification[] => state.notifications,

    /**
     * Check if modal is open
     */
    isModalOpen: (state) => (id: string): boolean => !!state.modals[id],

    /**
     * Check if loading
     */
    isLoading: (state) => (key: string): boolean => !!state.loading[key],

    /**
     * Check if any loading is active
     */
    hasActiveLoading: (state): boolean => Object.values(state.loading).some((v) => v),
  },

  actions: {
    /**
     * Toggle sidebar
     */
    toggleSidebar(): void {
      this.sidebarOpen = !this.sidebarOpen

      // Persist to localStorage
      if (import.meta.client) {
        localStorage.setItem('sidebar_open', String(this.sidebarOpen))
      }
    },

    /**
     * Set sidebar state
     */
    setSidebarOpen(open: boolean): void {
      this.sidebarOpen = open

      if (import.meta.client) {
        localStorage.setItem('sidebar_open', String(open))
      }
    },

    /**
     * Set theme
     */
    setTheme(theme: 'light' | 'dark' | 'auto'): void {
      this.theme = theme

      // Apply theme to document
      if (import.meta.client) {
        const root = document.documentElement

        if (theme === 'auto') {
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
          root.classList.toggle('dark', prefersDark)
        } else {
          root.classList.toggle('dark', theme === 'dark')
        }

        // Persist to localStorage
        localStorage.setItem('theme', theme)
      }
    },

    /**
     * Set locale
     */
    setLocale(locale: string): void {
      this.locale = locale

      if (import.meta.client) {
        localStorage.setItem('locale', locale)
      }
    },

    /**
     * Add notification
     */
    addNotification(notification: Omit<ToastNotification, 'id'>): void {
      const id = Math.random().toString(36).substring(2, 9)
      const duration = notification.duration ?? 5000
      const dismissible = notification.dismissible ?? true

      const toast: ToastNotification = {
        ...notification,
        id,
        duration,
        dismissible,
      }

      this.notifications.push(toast)

      // Auto-dismiss after duration
      if (duration > 0) {
        setTimeout(() => {
          this.removeNotification(id)
        }, duration)
      }
    },

    /**
     * Remove notification
     */
    removeNotification(id: string): void {
      const index = this.notifications.findIndex((n) => n.id === id)
      if (index !== -1) {
        this.notifications.splice(index, 1)
      }
    },

    /**
     * Clear all notifications
     */
    clearNotifications(): void {
      this.notifications = []
    },

    /**
     * Open modal
     */
    openModal(id: string): void {
      this.modals[id] = true
    },

    /**
     * Close modal
     */
    closeModal(id: string): void {
      this.modals[id] = false
    },

    /**
     * Toggle modal
     */
    toggleModal(id: string): void {
      this.modals[id] = !this.modals[id]
    },

    /**
     * Start loading
     */
    startLoading(key: string): void {
      this.loading[key] = true
    },

    /**
     * Stop loading
     */
    stopLoading(key: string): void {
      this.loading[key] = false
    },

    /**
     * Clear all loading states
     */
    clearLoading(): void {
      this.loading = {}
    },

    /**
     * Restore UI state from storage
     */
    restoreUIState(): void {
      if (!import.meta.client) {
        return
      }

      // Restore sidebar state
      const sidebarOpen = localStorage.getItem('sidebar_open')
      if (sidebarOpen !== null) {
        this.sidebarOpen = sidebarOpen === 'true'
      }

      // Restore theme
      const theme = localStorage.getItem('theme') as 'light' | 'dark' | 'auto' | null
      if (theme) {
        this.setTheme(theme)
      }

      // Restore locale
      const locale = localStorage.getItem('locale')
      if (locale) {
        this.locale = locale
      }
    },
  },
})
