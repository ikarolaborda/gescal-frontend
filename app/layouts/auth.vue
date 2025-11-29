<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <div class="bg-white rounded-2xl shadow-2xl p-8">
        <!-- Logo/Branding -->
        <div class="text-center mb-6">
          <h1 class="text-3xl font-bold text-gray-900">GESCAL</h1>
          <p class="text-sm text-gray-600 mt-2">Sistema de Gestão Social</p>
        </div>

        <!-- Page Content -->
        <slot />

        <!-- Footer -->
        <div class="mt-6 pt-6 border-t border-gray-200 text-center text-xs text-gray-500">
          <p>&copy; {{ currentYear }} GESCAL. Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>
