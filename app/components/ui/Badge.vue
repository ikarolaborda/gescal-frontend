<template>
  <span :class="badgeClasses">
    <slot />
  </span>
</template>

<script setup lang="ts">
import type { ColorVariant, SizeVariant } from '~/types/global'

const props = withDefaults(
  defineProps<{
    variant?: ColorVariant
    size?: SizeVariant
    rounded?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    rounded: false,
  }
)

const badgeClasses = computed(() => {
  const classes = ['inline-flex items-center justify-center font-medium']

  // Size variants
  const sizeClasses: Record<SizeVariant, string> = {
    xs: 'px-1.5 py-0.5 text-xs',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1 text-base',
    xl: 'px-4 py-1.5 text-lg',
  }

  // Color variants
  const variantClasses: Record<ColorVariant, string> = {
    primary: 'bg-primary-100 text-primary-800',
    secondary: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
    light: 'bg-gray-50 text-gray-700 border border-gray-200',
    dark: 'bg-gray-800 text-white',
  }

  classes.push(sizeClasses[props.size])
  classes.push(variantClasses[props.variant])

  if (props.rounded) {
    classes.push('rounded-full')
  } else {
    classes.push('rounded')
  }

  return classes.join(' ')
})
</script>
