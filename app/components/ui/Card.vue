<template>
  <div :class="cardClasses">
    <div v-if="$slots.header || title" :class="headerClasses">
      <slot name="header">
        <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
      </slot>
    </div>

    <div :class="bodyClasses">
      <slot />
    </div>

    <div v-if="$slots.footer" :class="footerClasses">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title?: string
    variant?: 'default' | 'bordered' | 'elevated'
    padding?: boolean
  }>(),
  {
    variant: 'default',
    padding: true,
  }
)

const cardClasses = computed(() => {
  const classes = ['bg-white rounded-lg']

  if (props.variant === 'bordered') {
    classes.push('border border-gray-200')
  } else if (props.variant === 'elevated') {
    classes.push('shadow-lg')
  } else {
    classes.push('shadow-md')
  }

  return classes.join(' ')
})

const headerClasses = computed(() => {
  const classes = ['border-b border-gray-200']
  if (props.padding) {
    classes.push('px-6 py-4')
  }
  return classes.join(' ')
})

const bodyClasses = computed(() => {
  const classes = []
  if (props.padding) {
    classes.push('px-6 py-4')
  }
  return classes.join(' ')
})

const footerClasses = computed(() => {
  const classes = ['border-t border-gray-200 bg-gray-50']
  if (props.padding) {
    classes.push('px-6 py-4')
  }
  return classes.join(' ')
})
</script>
