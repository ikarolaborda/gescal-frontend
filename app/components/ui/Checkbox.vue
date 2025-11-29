<template>
  <div class="flex items-start gap-2">
    <input
      :id="checkboxId"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      :required="required"
      class="mt-0.5 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
      @change="handleChange"
    />
    <label :for="checkboxId" class="text-sm text-gray-700 cursor-pointer">
      <slot>{{ label }}</slot>
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    label?: string
    disabled?: boolean
    required?: boolean
  }>(),
  {
    modelValue: false,
    disabled: false,
    required: false,
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const checkboxId = computed(() => `checkbox-${Math.random().toString(36).substring(2, 9)}`)

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>
