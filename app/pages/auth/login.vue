<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const { t } = useI18n()
const { login, isLoading, error } = useAuth()
const router = useRouter()

const formData = reactive({
  email: '',
  password: '',
})

const formErrors = ref<Record<string, string>>({})

const handleSubmit = async () => {
  formErrors.value = {}

  // Client-side validation
  if (!formData.email) {
    formErrors.value.email = t('errors.required')
    return
  }
  if (!formData.password) {
    formErrors.value.password = t('errors.required')
    return
  }

  try {
    await login({
      email: formData.email,
      password: formData.password,
    })

    // Redirect to dashboard on success
    router.push('/dashboard')
  } catch (err: any) {
    // Error handled by auth store
    formErrors.value.general = error.value || t('auth.login.error_generic')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {{ t('auth.login.title') }}
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          {{ t('auth.login.subtitle') }}
        </p>
      </div>

      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <Alert v-if="formErrors.general" type="error">
          {{ formErrors.general }}
        </Alert>

        <div class="rounded-md shadow-sm space-y-4">
          <Input
            v-model="formData.email"
            type="email"
            :label="t('auth.login.email')"
            :placeholder="t('auth.login.email_placeholder')"
            :error="formErrors.email"
            required
            autocomplete="email"
          />

          <Input
            v-model="formData.password"
            type="password"
            :label="t('auth.login.password')"
            :placeholder="t('auth.login.password_placeholder')"
            :error="formErrors.password"
            required
            autocomplete="current-password"
          />
        </div>

        <div class="flex items-center justify-between">
          <Checkbox id="remember" label="Lembrar-me" />

          <NuxtLink
            to="/auth/forgot-password"
            class="text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            {{ t('auth.login.forgot_password') }}
          </NuxtLink>
        </div>

        <Button
          type="submit"
          class="w-full"
          :loading="isLoading"
          :disabled="isLoading"
        >
          {{ t('auth.login.submit') }}
        </Button>

        <div class="text-center">
          <span class="text-sm text-gray-600">
            {{ t('auth.login.no_account') }}
          </span>
          <NuxtLink
            to="/auth/register"
            class="ml-1 text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            {{ t('auth.login.register_link') }}
          </NuxtLink>
        </div>
      </form>
    </div>
  </div>
</template>
