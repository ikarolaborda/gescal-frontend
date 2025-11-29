<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const { t } = useI18n()
const { fetchStats, fetchActivities } = useDashboard()

// Fetch dashboard data
const { data: stats, pending: statsLoading } = await useAsyncData(
  'dashboard-stats',
  () => fetchStats()
)

const { data: activities, pending: activitiesLoading } = await useAsyncData(
  'dashboard-activities',
  () => fetchActivities(10)
)

// Compute stat card data
const statCards = computed(() => [
  {
    title: t('dashboard.stats.people'),
    value: stats.value?.people_count || 0,
    icon: '👥',
    color: 'blue' as const,
  },
  {
    title: t('dashboard.stats.families'),
    value: stats.value?.families_count || 0,
    icon: '🏘️',
    color: 'green' as const,
  },
  {
    title: t('dashboard.stats.benefits'),
    value: stats.value?.active_benefits_count || 0,
    icon: '🎁',
    color: 'purple' as const,
  },
  {
    title: t('dashboard.stats.visits'),
    value: stats.value?.visits_this_month || 0,
    icon: '📅',
    color: 'orange' as const,
  },
])
</script>

<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900">
        {{ t('dashboard.title') }}
      </h1>
      <p class="mt-1 text-sm text-gray-600">
        {{ t('dashboard.welcome') }}
      </p>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <DashboardStatCard
        v-for="(card, index) in statCards"
        :key="index"
        :title="card.title"
        :value="card.value"
        :icon="card.icon"
        :color="card.color"
        :loading="statsLoading"
      />
    </div>

    <!-- Quick Actions -->
    <div>
      <h2 class="text-lg font-semibold text-gray-900 mb-4">
        {{ t('dashboard.actions.title') }}
      </h2>
      <DashboardQuickActions />
    </div>

    <!-- Recent Activities -->
    <DashboardRecentActivities
      :activities="activities || []"
      :loading="activitiesLoading"
    />
  </div>
</template>
