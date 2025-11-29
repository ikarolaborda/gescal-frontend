<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <div class="flex">
      <!-- Sidebar -->
      <AppSidebar />

      <!-- Main Content -->
      <main class="flex-1 transition-all duration-300">
        <div class="container mx-auto px-4 py-6">
          <!-- Breadcrumbs -->
          <Breadcrumbs class="mb-4" />

          <!-- Page Content -->
          <slot />
        </div>
      </main>
    </div>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
// Default layout with header, sidebar, and footer
</script>
