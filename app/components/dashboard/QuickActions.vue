<script setup lang="ts">
const { t } = useI18n()

interface QuickAction {
  title: string
  description: string
  icon: string
  to: string
  color: 'blue' | 'green' | 'purple' | 'orange'
}

const actions = computed<QuickAction[]>(() => [
  {
    title: t('dashboard.actions.register_person.title'),
    description: t('dashboard.actions.register_person.description'),
    icon: '👤',
    to: '/people/create',
    color: 'blue',
  },
  {
    title: t('dashboard.actions.create_family.title'),
    description: t('dashboard.actions.create_family.description'),
    icon: '🏠',
    to: '/families/create',
    color: 'green',
  },
  {
    title: t('dashboard.actions.enroll_benefit.title'),
    description: t('dashboard.actions.enroll_benefit.description'),
    icon: '📋',
    to: '/benefits/enroll',
    color: 'purple',
  },
  {
    title: t('dashboard.actions.schedule_visit.title'),
    description: t('dashboard.actions.schedule_visit.description'),
    icon: '📝',
    to: '/visits/schedule',
    color: 'orange',
  },
])

const getColorClasses = (color: string) => {
  const colors = {
    blue: 'border-blue-200 hover:border-blue-400 hover:bg-blue-50',
    green: 'border-green-200 hover:border-green-400 hover:bg-green-50',
    purple: 'border-purple-200 hover:border-purple-400 hover:bg-purple-50',
    orange: 'border-orange-200 hover:border-orange-400 hover:bg-orange-50',
  }
  return colors[color as keyof typeof colors]
}
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <NuxtLink
      v-for="action in actions"
      :key="action.to"
      :to="action.to"
      :class="[
        'block p-6 rounded-lg border-2 transition-all cursor-pointer',
        getColorClasses(action.color),
      ]"
    >
      <div class="text-3xl mb-3">{{ action.icon }}</div>
      <h3 class="font-semibold text-gray-900 mb-1">
        {{ action.title }}
      </h3>
      <p class="text-sm text-gray-600">
        {{ action.description }}
      </p>
    </NuxtLink>
  </div>
</template>
