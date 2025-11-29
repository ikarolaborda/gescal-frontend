<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 flex items-center justify-center p-4">
    <div class="max-w-4xl w-full">
      <div class="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        <div class="text-center">
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            GESCAL
          </h1>
          <h2 class="text-xl md:text-2xl text-primary-600 font-medium mb-6">
            Sistema de Gestão Social
          </h2>
          <p class="text-gray-600 text-lg mb-8">
            Sistema de Gestão de Cadastro e Assistência Social
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button class="btn-primary text-lg px-8 py-3">
              Acessar Sistema
            </button>
            <button class="btn-secondary text-lg px-8 py-3">
              Saiba Mais
            </button>
          </div>
        </div>

        <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="text-center p-4">
            <div class="text-primary-600 text-3xl mb-2">👥</div>
            <h3 class="font-semibold text-gray-900 mb-2">Gestão de Pessoas</h3>
            <p class="text-gray-600 text-sm">Cadastro completo de pessoas e famílias</p>
          </div>
          <div class="text-center p-4">
            <div class="text-primary-600 text-3xl mb-2">📋</div>
            <h3 class="font-semibold text-gray-900 mb-2">Benefícios</h3>
            <p class="text-gray-600 text-sm">Gerenciamento de benefícios sociais</p>
          </div>
          <div class="text-center p-4">
            <div class="text-primary-600 text-3xl mb-2">📊</div>
            <h3 class="font-semibold text-gray-900 mb-2">Relatórios</h3>
            <p class="text-gray-600 text-sm">Relatórios detalhados e exportação</p>
          </div>
        </div>

        <div class="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>Vue 3 + Nuxt 3 + Tailwind CSS + Pinia</p>
          <p class="mt-1">Frontend MVP - Ready for Development 🚀</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { isAuthenticated } = useAuth()
const router = useRouter()

// Redirect based on authentication status
onMounted(() => {
  if (isAuthenticated.value) {
    router.push('/dashboard')
  } else {
    router.push('/auth/login')
  }
})
</script>
