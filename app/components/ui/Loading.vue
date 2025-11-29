<template>
  <div v-if="show" :class="containerClasses">
    <div :class="spinnerClasses">
      <div class="animate-spin rounded-full border-4 border-current border-t-transparent" :style="spinnerStyle" />
    </div>
    <p v-if="text" class="mt-3 text-sm text-gray-600">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    show?: boolean
    size?: 'sm' | 'md' | 'lg' | 'xl'
    text?: string
    fullscreen?: boolean
    overlay?: boolean
  }>(),
  {
    show: true,
    size: 'md',
    fullscreen: false,
    overlay: false,
  }
)

const sizeMap = {
  sm: '24px',
  md: '40px',
  lg: '56px',
  xl: '72px',
}

const containerClasses = computed(() => {
  const classes = ['flex flex-col items-center justify-center']

  if (props.fullscreen) {
    classes.push('fixed inset-0 z-50')
    if (props.overlay) {
      classes.push('bg-black bg-opacity-50')
    } else {
      classes.push('bg-white')
    }
  } else {
    classes.push('py-8')
  }

  return classes.join(' ')
})

const spinnerClasses = computed(() => {
  return 'text-primary-600'
})

const spinnerStyle = computed(() => ({
  width: sizeMap[props.size],
  height: sizeMap[props.size],
}))
</script>
