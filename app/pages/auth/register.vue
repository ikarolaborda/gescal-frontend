<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const { t } = useI18n()
const { register, isLoading, error } = useAuth()
const router = useRouter()

const formData = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
})

const formErrors = ref<Record<string, string>>({})

const handleSubmit = async () => {
  formErrors.value = {}

  // Client-side validation
  if (!formData.name) {
    formErrors.value.name = t('errors.required')
    return
  }
  if (!formData.email) {
    formErrors.value.email = t('errors.required')
    return
  }
  if (!formData.password) {
    formErrors.value.password = t('errors.required')
    return
  }
  if (formData.password.length < 8) {
    formErrors.value.password = t('validation.min_length', { min: 8 })
    return
  }
  if (formData.password !== formData.password_confirmation) {
    formErrors.value.password_confirmation = t('auth.register.password_mismatch')
    return
  }

  try {
    await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      password_confirmation: formData.password_confirmation,
      organization_id: 1, // TODO: Get from context or allow user to select
    } as any)

    // Redirect to dashboard on success (auto-login after registration)
    router.push('/dashboard')
  } catch (err: any) {
    formErrors.value.general = error.value || t('auth.register.error_generic')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {{ t('auth.register.title') }}
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          {{ t('auth.register.subtitle') }}
        </p>
      </div>

      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <Alert v-if="formErrors.general" type="error">
          {{ formErrors.general }}
        </Alert>

        <div class="rounded-md shadow-sm space-y-4">
          <Input
            v-model="formData.name"
            type="text"
            :label="t('auth.register.name')"
            :placeholder="t('auth.register.name_placeholder')"
            :error="formErrors.name"
            required
            autocomplete="name"
          />

          <Input
            v-model="formData.email"
            type="email"
            :label="t('auth.register.email')"
            :placeholder="t('auth.register.email_placeholder')"
            :error="formErrors.email"
            required
            autocomplete="email"
          />

          <Input
            v-model="formData.password"
            type="password"
            :label="t('auth.register.password')"
            :placeholder="t('auth.register.password_placeholder')"
            :error="formErrors.password"
            required
            autocomplete="new-password"
          />

          <Input
            v-model="formData.password_confirmation"
            type="password"
            :label="t('auth.register.password_confirmation')"
            :placeholder="t('auth.register.password_confirmation_placeholder')"
            :error="formErrors.password_confirmation"
            required
            autocomplete="new-password"
          />
        </div>

        <Button
          type="submit"
          class="w-full"
          :loading="isLoading"
          :disabled="isLoading"
        >
          {{ t('auth.register.submit') }}
        </Button>

        <div class="text-center">
          <span class="text-sm text-gray-600">
            {{ t('auth.register.have_account') }}
          </span>
          <NuxtLink
            to="/auth/login"
            class="ml-1 text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            {{ t('auth.register.login_link') }}
          </NuxtLink>
        </div>
      </form>
    </div>
  </div>
</template>
