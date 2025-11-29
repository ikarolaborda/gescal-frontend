/**
 * Modal Composable
 *
 * Composable for managing modal dialogs
 */

import type { Ref } from 'vue'
import type { ModalConfig } from '~/types/global'

export interface UseModalReturn {
  isOpen: Ref<boolean>
  config: Ref<ModalConfig | null>

  open: (config?: Partial<ModalConfig>) => void
  close: () => void
  toggle: () => void
  confirm: () => Promise<void>
}

/**
 * Modal state management
 */
export function useModal(id: string, defaultConfig?: Partial<ModalConfig>): UseModalReturn {
  const isOpen = ref(false)
  const config = ref<ModalConfig | null>(null)

  const open = (userConfig?: Partial<ModalConfig>) => {
    config.value = {
      id,
      size: 'md',
      closable: true,
      persistent: false,
      ...defaultConfig,
      ...userConfig,
    } as ModalConfig

    isOpen.value = true
  }

  const close = () => {
    if (config.value?.onClose) {
      config.value.onClose()
    }

    isOpen.value = false

    // Clear config after animation
    setTimeout(() => {
      config.value = null
    }, 300)
  }

  const toggle = () => {
    if (isOpen.value) {
      close()
    } else {
      open()
    }
  }

  const confirm = async () => {
    if (config.value?.onConfirm) {
      await config.value.onConfirm()
    }
    close()
  }

  return {
    isOpen,
    config,
    open,
    close,
    toggle,
    confirm,
  }
}
