"use client"

import { useState } from "react"
import { Home, FolderOpen, MessageSquare, Users, Settings, Key, ChevronLeft, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: FolderOpen, label: "Documents" },
  { icon: MessageSquare, label: "Chat Logs" },
  { icon: Users, label: "Users" },
  { icon: Settings, label: "Settings" },
  { icon: Key, label: "API Keys" },
]

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-card transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-16 items-center border-b border-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            <span className="font-semibold text-lg">PaperBrain</span>
          </div>
        )}
        {collapsed && <Brain className="h-6 w-6 text-primary mx-auto" />}
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant={item.active ? "secondary" : "ghost"}
            className={cn("w-full justify-start gap-3", collapsed && "justify-center px-2")}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </Button>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <Button variant="ghost" size="sm" className="w-full justify-center" onClick={() => setCollapsed(!collapsed)}>
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </Button>
      </div>
    </aside>
  )
}
