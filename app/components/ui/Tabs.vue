<script setup lang="ts">
import { ref, provide, computed } from 'vue'

interface Tab {
  id: string
  label: string
  disabled?: boolean
}

interface Props {
  tabs: Tab[]
  modelValue?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
})

const emit = defineEmits<{
  'update:modelValue': [tabId: string]
}>()

const activeTab = computed({
  get: () => props.modelValue || props.tabs[0]?.id || '',
  set: (value) => emit('update:modelValue', value),
})

const selectTab = (tabId: string) => {
  const tab = props.tabs.find((t) => t.id === tabId)
  if (tab && !tab.disabled) {
    activeTab.value = tabId
  }
}

// Provide active tab to child TabPanel components
provide('activeTab', activeTab)
</script>

<template>
  <div class="w-full">
    <div class="border-b border-gray-200">
      <nav class="-mb-px flex space-x-8" aria-label="Tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :disabled="tab.disabled"
          :class="[
            'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium transition-colors',
            activeTab === tab.id
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
            tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
          ]"
          @click="selectTab(tab.id)"
        >
          {{ tab.label }}
        </button>
      </nav>
    </div>

    <div class="mt-4">
      <slot />
    </div>
  </div>
</template>
