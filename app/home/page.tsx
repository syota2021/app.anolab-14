"use client"

import DashboardLayout from "@/components/dashboard-layout"
import { ChevronRight, Clock, CheckCircle2, Star, TrendingUp, Target, Zap, Award, ClipboardList } from "lucide-react"
import Link from "next/link"
import { availableTasks, recentActivity, stats } from "@/lib/mock-data"

export default function HomePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-accent/10 via-card to-primary/10 border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">おかえりなさい、山田さん！</h1>
              <p className="mt-1 text-muted-foreground">今日も素晴らしい一日になりますように。</p>
            </div>
            <div className="hidden md:flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-green-600">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">{stats.streak}日連続ログイン</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">今月の収益</span>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">¥{stats.thisMonth.toLocaleString()}</p>
            <p className="mt-1 text-xs text-green-600">+23% 先月比</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">完了タスク</span>
              <Target className="h-4 w-4 text-blue-500" />
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">{stats.tasksCompleted}</p>
            <p className="mt-1 text-xs text-muted-foreground">今月</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">平均評価</span>
              <Star className="h-4 w-4 text-amber-500" />
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">{stats.averageRating}</p>
            <div className="mt-1 flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${i <= Math.floor(stats.averageRating) ? "fill-amber-500 text-amber-500" : "text-muted"}`}
                />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">作業時間</span>
              <Clock className="h-4 w-4 text-purple-500" />
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">{stats.hoursWorked}h</p>
            <p className="mt-1 text-xs text-muted-foreground">今月</p>
          </div>
        </div>

        {/* Available Tasks Preview */}
        <div className="rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border p-5">
            <h2 className="text-lg font-semibold text-foreground">利用可能なタスク</h2>
            <Link href="/task" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              すべて見る
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {availableTasks.slice(0, 3).map((task) => (
              <div key={task.id} className="flex items-center justify-between p-5 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <ClipboardList className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{task.title}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-navy/10 text-navy font-medium">
                        {task.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{task.estimatedTime}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">
                    ¥{task.hourlyRate.toLocaleString()}
                    <span className="text-xs font-normal text-muted-foreground">/時給</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{task.tasksAvailable}件</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border p-5">
            <h2 className="text-lg font-semibold text-foreground">最近のアクティビティ</h2>
          </div>
          <div className="divide-y divide-border">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-5">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      activity.type === "task" ? "bg-green-500/10" : "bg-blue-500/10"
                    }`}
                  >
                    {activity.type === "task" ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <Award className="h-5 w-5 text-blue-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{activity.title}</p>
                    <p className="text-xs text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
                {activity.amount > 0 && (
                  <p className="font-bold text-green-600">+¥{activity.amount.toLocaleString()}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
