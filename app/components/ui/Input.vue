<template>
  <div class="w-full">
    <label v-if="label" :for="inputId" class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <div class="relative">
      <input
        :id="inputId"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :min="min"
        :max="max"
        :step="step"
        :pattern="pattern"
        :class="inputClasses"
        @input="handleInput"
        @blur="handleBlur"
        @focus="$emit('focus', $event)"
      />

      <span v-if="icon" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        {{ icon }}
      </span>
    </div>

    <p v-if="hint && !error" class="mt-1 text-sm text-gray-500">
      {{ hint }}
    </p>

    <p v-if="error" class="mt-1 text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time'
    label?: string
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    error?: string
    hint?: string
    icon?: string
    min?: number | string
    max?: number | string
    step?: number | string
    pattern?: string
  }>(),
  {
    type: 'text',
    disabled: false,
    readonly: false,
    required: false,
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

const inputId = computed(() => `input-${Math.random().toString(36).substring(2, 9)}`)

const inputClasses = computed(() => {
  const classes = [
    'w-full px-3 py-2 border rounded-lg transition-colors',
    'focus:outline-none focus:ring-2 focus:ring-offset-0',
    'disabled:bg-gray-100 disabled:cursor-not-allowed',
    'read-only:bg-gray-50',
  ]

  if (props.icon) {
    classes.push('pl-10')
  }

  if (props.error) {
    classes.push('border-red-300 focus:border-red-500 focus:ring-red-200')
  } else {
    classes.push('border-gray-300 focus:border-primary-500 focus:ring-primary-200')
  }

  return classes.join(' ')
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = props.type === 'number' ? Number(target.value) : target.value
  emit('update:modelValue', value)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}
</script>
