export interface DashboardStats {
  people_count: number
  families_count: number
  active_benefits_count: number
  visits_this_month: number
}

export interface Activity {
  id: string
  type: string
  description: string
  user: string
  timestamp: string
}

export const useDashboard = () => {
  const { $api } = useNuxtApp()

  // Fetch dashboard statistics
  const fetchStats = async (): Promise<DashboardStats> => {
    try {
      const response = await $api.get<{ data: DashboardStats }>('/dashboard/stats')
      return response.data.data
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
      // Return default values on error
      return {
        people_count: 0,
        families_count: 0,
        active_benefits_count: 0,
        visits_this_month: 0,
      }
    }
  }

  // Fetch recent activities
  const fetchActivities = async (limit = 10): Promise<Activity[]> => {
    try {
      const response = await $api.get<{ data: Activity[] }>('/dashboard/activities', {
        params: { limit },
      })
      return response.data.data
    } catch (error) {
      console.error('Error fetching dashboard activities:', error)
      // Return empty array on error
      return []
    }
  }

  return {
    fetchStats,
    fetchActivities,
  }
}
