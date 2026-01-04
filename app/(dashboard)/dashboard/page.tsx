"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { AppLayout } from "@/components/AppLayout"
import { ChartSection } from "@/components/ChartSection"
import { RecentActivity } from "@/components/RecentActivity"
import { StatsCards } from "@/components/StatsCards"
import { TopQuestions } from "@/components/TopQuestions"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <AppLayout>
      <div className="p-6">
        <div className="mx-auto max-w-[1600px] space-y-6">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, {user.user_metadata?.full_name?.split(' ')[0] || 'User'}!
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your documents today.
            </p>
          </div>

          {/* Stats Cards */}
          <StatsCards />

          {/* Charts */}
          <ChartSection />

          {/* Recent Activity */}
          <RecentActivity />

          {/* Top Questions */}
          <TopQuestions />
        </div>
      </div>
    </AppLayout>
  )
}