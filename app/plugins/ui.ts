/**
 * UI Plugin
 *
 * Initializes UI state and restores preferences
 */

export default defineNuxtPlugin(() => {
  const uiStore = useUIStore()

  // Only restore UI state on client side
  if (import.meta.client) {
    uiStore.restoreUIState()
  }
})
