"use client"

import { FileText, MessageSquare, Users, Activity } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/contexts/AuthContext"

interface Stats {
  totalDocuments: number
  totalChats: number
  totalMessages: number
  processingDocuments: number
}

export function StatsCards() {
  const { user } = useAuth()
  const [stats, setStats] = useState<Stats>({
    totalDocuments: 0,
    totalChats: 0,
    totalMessages: 0,
    processingDocuments: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return

      try {
        // Get total documents
        const { count: docsCount } = await supabase
          .from('documents')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id)

        // Get processed documents
        const { count: processedCount } = await supabase
          .from('documents')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id)
          .eq('status', 'processed')

        // Get total chats
        const { count: chatsCount } = await supabase
          .from('chats')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id)

        // Get total messages
        const { data: chats } = await supabase
          .from('chats')
          .select('id')
          .eq('user_id', user.id)

        let messagesCount = 0
        if (chats && chats.length > 0) {
          const { count } = await supabase
            .from('messages')
            .select('*', { count: 'exact', head: true })
            .in('chat_id', chats.map(c => c.id))
          
          messagesCount = count || 0
        }

        setStats({
          totalDocuments: docsCount || 0,
          totalChats: chatsCount || 0,
          totalMessages: messagesCount,
          processingDocuments: (docsCount || 0) - (processedCount || 0),
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()

    // Subscribe to real-time updates
    const documentsChannel = supabase
      .channel('documents-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'documents', filter: `user_id=eq.${user?.id}` },
        () => fetchStats()
      )
      .subscribe()

    const chatsChannel = supabase
      .channel('chats-changes')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'chats', filter: `user_id=eq.${user?.id}` },
        () => fetchStats()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(documentsChannel)
      supabase.removeChannel(chatsChannel)
    }
  }, [user])

  const statsData = [
    {
      title: "Total Documents",
      value: loading ? "..." : stats.totalDocuments.toString(),
      change: stats.processingDocuments > 0 
        ? `${stats.processingDocuments} processing` 
        : "All processed",
      changeType: stats.processingDocuments > 0 ? "neutral" : "positive",
      icon: FileText,
    },
    {
      title: "Total Chats",
      value: loading ? "..." : stats.totalChats.toString(),
      change: stats.totalChats > 0 ? `${stats.totalMessages} messages` : "Start chatting",
      changeType: "neutral" as const,
      icon: MessageSquare,
    },
    {
      title: "Messages",
      value: loading ? "..." : stats.totalMessages.toString(),
      change: stats.totalChats > 0 
        ? `${(stats.totalMessages / stats.totalChats).toFixed(1)} avg per chat`
        : "No messages yet",
      changeType: "neutral" as const,
      icon: Activity,
    },
    {
      title: "Storage Used",
      value: loading ? "..." : "0 MB",
      change: "0% of limit",
      changeType: "neutral" as const,
      icon: Users,
    },
  ]

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {statsData.map((stat) => (
        <Card key={stat.title} className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground font-medium">{stat.title}</p>
                <p className="mt-2 text-3xl font-semibold text-foreground">{stat.value}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      stat.changeType === "positive"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="rounded-full bg-primary/10 p-3">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}