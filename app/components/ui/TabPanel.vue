<script setup lang="ts">
import { inject, computed, type ComputedRef } from 'vue'

interface Props {
  id: string
}

const props = defineProps<Props>()

const activeTab = inject<ComputedRef<string>>('activeTab')

const isActive = computed(() => activeTab?.value === props.id)
</script>

<template>
  <div v-show="isActive">
    <slot />
  </div>
</template>
