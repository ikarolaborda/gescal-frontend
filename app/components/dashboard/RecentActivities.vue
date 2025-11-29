<script setup lang="ts">
interface Activity {
  id: string
  type: string
  description: string
  user: string
  timestamp: string
}

interface Props {
  activities: Activity[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
})

const { t } = useI18n()

const getActivityIcon = (type: string) => {
  const icons: Record<string, string> = {
    person_created: '👤',
    family_created: '🏠',
    benefit_enrolled: '📋',
    visit_scheduled: '📝',
    visit_completed: '✅',
    default: '📌',
  }
  return icons[type] || icons.default
}

const formatTimestamp = (timestamp: string) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

  if (diffInHours < 1) {
    return t('dashboard.activities.just_now')
  } else if (diffInHours < 24) {
    return t('dashboard.activities.hours_ago', { hours: diffInHours })
  } else {
    const diffInDays = Math.floor(diffInHours / 24)
    return t('dashboard.activities.days_ago', { days: diffInDays })
  }
}
</script>

<template>
  <Card>
    <template #header>
      <h3 class="text-lg font-semibold text-gray-900">
        {{ t('dashboard.activities.title') }}
      </h3>
    </template>

    <div v-if="loading" class="space-y-3">
      <div v-for="i in 5" :key="i" class="flex items-start gap-3 p-3">
        <div class="w-10 h-10 bg-gray-200 animate-pulse rounded-full" />
        <div class="flex-1 space-y-2">
          <div class="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
          <div class="h-3 bg-gray-200 animate-pulse rounded w-1/2" />
        </div>
      </div>
    </div>

    <div v-else-if="activities.length === 0" class="text-center py-8 text-gray-500">
      {{ t('dashboard.activities.empty') }}
    </div>

    <div v-else class="space-y-1">
      <div
        v-for="activity in activities"
        :key="activity.id"
        class="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <div class="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
          <span class="text-lg">{{ getActivityIcon(activity.type) }}</span>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm text-gray-900">
            {{ activity.description }}
          </p>
          <p class="text-xs text-gray-500 mt-1">
            {{ activity.user }} • {{ formatTimestamp(activity.timestamp) }}
          </p>
        </div>
      </div>
    </div>
  </Card>
</template>
