<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <div class="max-w-2xl w-full">
      <div class="bg-white rounded-xl shadow-lg p-8 text-center">
        <!-- Error Icon -->
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
          <span class="text-red-600 text-3xl">⚠️</span>
        </div>

        <!-- Error Code -->
        <h1 class="text-4xl font-bold text-gray-900 mb-2">
          {{ error?.statusCode || 500 }}
        </h1>

        <!-- Error Message -->
        <p class="text-xl text-gray-600 mb-6">
          {{ error?.statusMessage || 'Ocorreu um erro inesperado' }}
        </p>

        <!-- Error Details -->
        <p v-if="error?.message" class="text-sm text-gray-500 mb-6">
          {{ error.message }}
        </p>

        <!-- Actions -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            class="btn-primary px-6 py-3"
            @click="handleError"
          >
            Voltar ao Início
          </button>
          <button
            v-if="error?.statusCode !== 404"
            class="btn-secondary px-6 py-3"
            @click="clearError"
          >
            Tentar Novamente
          </button>
        </div>

        <!-- Development Info -->
        <div v-if="isDev && error?.stack" class="mt-8 text-left">
          <details class="bg-gray-100 rounded-lg p-4">
            <summary class="cursor-pointer font-semibold text-sm text-gray-700">
              Stack Trace (Desenvolvimento)
            </summary>
            <pre class="mt-4 text-xs text-gray-600 overflow-auto">{{ error.stack }}</pre>
          </details>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  error: {
    statusCode?: number
    statusMessage?: string
    message?: string
    stack?: string
  }
}>()

const isDev = import.meta.dev

const handleError = () => {
  clearError({ redirect: '/' })
}
</script>
