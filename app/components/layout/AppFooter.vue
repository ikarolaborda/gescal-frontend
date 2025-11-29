<template>
  <footer class="bg-white border-t border-gray-200 mt-auto">
    <div class="container mx-auto px-4 py-4">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <p>
          &copy; {{ currentYear }} GESCAL - Sistema de Gestão Social
        </p>
        <div class="flex items-center gap-4">
          <NuxtLink to="/about" class="hover:text-primary-600 transition-colors">
            Sobre
          </NuxtLink>
          <NuxtLink to="/help" class="hover:text-primary-600 transition-colors">
            Ajuda
          </NuxtLink>
          <NuxtLink to="/privacy" class="hover:text-primary-600 transition-colors">
            Privacidade
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>
