<template>
  <div v-if="!dismissed" :class="alertClasses" role="alert">
    <div class="flex items-start gap-3">
      <span class="text-xl flex-shrink-0">{{ iconEmoji }}</span>

      <div class="flex-1 min-w-0">
        <p v-if="title" class="font-semibold mb-1">{{ title }}</p>
        <div class="text-sm">
          <slot>{{ message }}</slot>
        </div>
      </div>

      <button
        v-if="dismissible"
        class="flex-shrink-0 text-current opacity-70 hover:opacity-100 transition-opacity"
        @click="dismiss"
        aria-label="Fechar"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    type?: 'success' | 'error' | 'warning' | 'info'
    title?: string
    message?: string
    dismissible?: boolean
  }>(),
  {
    type: 'info',
    dismissible: false,
  }
)

const emit = defineEmits<{
  dismiss: []
}>()

const dismissed = ref(false)

const alertClasses = computed(() => {
  const classes = ['rounded-lg p-4 border']

  const typeClasses = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  }

  classes.push(typeClasses[props.type])
  return classes.join(' ')
})

const iconEmoji = computed(() => {
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  }
  return icons[props.type]
})

const dismiss = () => {
  dismissed.value = true
  emit('dismiss')
}
</script>
