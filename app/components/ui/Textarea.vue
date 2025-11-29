<template>
  <div class="w-full">
    <label v-if="label" :for="textareaId" class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <textarea
      :id="textareaId"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :rows="rows"
      :maxlength="maxlength"
      :class="textareaClasses"
      @input="handleInput"
      @blur="$emit('blur', $event)"
      @focus="$emit('focus', $event)"
    />

    <div v-if="maxlength || hint || error" class="mt-1 flex items-center justify-between">
      <p v-if="hint && !error" class="text-sm text-gray-500">
        {{ hint }}
      </p>
      <p v-if="error" class="text-sm text-red-600">
        {{ error }}
      </p>
      <p v-if="maxlength" class="text-xs text-gray-400">
        {{ currentLength }}/{{ maxlength }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: string
    label?: string
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    rows?: number
    maxlength?: number
    error?: string
    hint?: string
  }>(),
  {
    rows: 4,
    disabled: false,
    readonly: false,
    required: false,
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

const textareaId = computed(() => `textarea-${Math.random().toString(36).substring(2, 9)}`)

const currentLength = computed(() => props.modelValue?.length || 0)

const textareaClasses = computed(() => {
  const classes = [
    'w-full px-3 py-2 border rounded-lg transition-colors resize-y',
    'focus:outline-none focus:ring-2 focus:ring-offset-0',
    'disabled:bg-gray-100 disabled:cursor-not-allowed',
    'read-only:bg-gray-50',
  ]

  if (props.error) {
    classes.push('border-red-300 focus:border-red-500 focus:ring-red-200')
  } else {
    classes.push('border-gray-300 focus:border-primary-500 focus:ring-primary-200')
  }

  return classes.join(' ')
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>
