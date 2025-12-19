"use client"

import DashboardLayout from "@/components/dashboard-layout"
import { Clock, ClipboardList, Play } from "lucide-react"
import { availableTasks } from "@/lib/mock-data"

export default function TaskPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">利用可能なタスク</h1>
          <p className="mt-1 text-muted-foreground">あなたのスキルにマッチしたタスクを選んで開始しましょう。</p>
        </div>

        <div className="grid gap-4">
          {availableTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-foreground">{task.title}</h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        task.difficulty === "初級"
                          ? "bg-green-500/10 text-green-600"
                          : task.difficulty === "中級"
                            ? "bg-amber-500/10 text-amber-600"
                            : "bg-red-500/10 text-red-600"
                      }`}
                    >
                      {task.difficulty}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{task.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-navy/10 text-navy font-medium">
                      {task.category}
                    </span>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {task.estimatedTime}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <ClipboardList className="h-4 w-4" />
                      {task.tasksAvailable}件利用可能
                    </div>
                  </div>
                </div>
                <div className="ml-6 text-right">
                  <p className="text-2xl font-bold text-foreground">¥{task.hourlyRate.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">/時給</p>
                  <button className="mt-4 flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-colors">
                    <Play className="h-4 w-4" />
                    開始する
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
