<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const { t } = useI18n()
const { $api } = useNuxtApp()

const formData = reactive({
  email: '',
})

const formErrors = ref<Record<string, string>>({})
const isLoading = ref(false)
const successMessage = ref('')

const handleSubmit = async () => {
  formErrors.value = {}
  successMessage.value = ''

  // Client-side validation
  if (!formData.email) {
    formErrors.value.email = t('errors.required')
    return
  }

  isLoading.value = true

  try {
    await $api.post('/auth/forgot-password', {
      email: formData.email,
    })

    successMessage.value = t('auth.forgot_password.success')
    formData.email = '' // Clear form
  } catch (err: any) {
    // Always show success message for security (don't reveal if email exists)
    successMessage.value = t('auth.forgot_password.success')
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {{ t('auth.forgot_password.title') }}
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          {{ t('auth.forgot_password.subtitle') }}
        </p>
      </div>

      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <Alert v-if="successMessage" type="success">
          {{ successMessage }}
        </Alert>

        <Alert v-if="formErrors.general" type="error">
          {{ formErrors.general }}
        </Alert>

        <div class="rounded-md shadow-sm">
          <Input
            v-model="formData.email"
            type="email"
            :label="t('auth.forgot_password.email')"
            :placeholder="t('auth.forgot_password.email_placeholder')"
            :error="formErrors.email"
            required
            autocomplete="email"
          />
        </div>

        <Button
          type="submit"
          class="w-full"
          :loading="isLoading"
          :disabled="isLoading"
        >
          {{ t('auth.forgot_password.submit') }}
        </Button>

        <div class="text-center">
          <NuxtLink
            to="/auth/login"
            class="text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            {{ t('auth.forgot_password.back_to_login') }}
          </NuxtLink>
        </div>
      </form>
    </div>
  </div>
</template>
