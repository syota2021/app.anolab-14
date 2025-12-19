"use client"

import DashboardLayout from "@/components/dashboard-layout"
import { DollarSign, Calendar, BarChart3, CheckCircle2 } from "lucide-react"
import { recentActivity, stats } from "@/lib/mock-data"

export default function EarningPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">収益</h1>
          <p className="mt-1 text-muted-foreground">あなたの収益履歴と統計を確認できます。</p>
        </div>

        {/* Earnings Summary */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10">
                <DollarSign className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">累計収益</p>
                <p className="text-2xl font-bold text-foreground">¥{stats.totalEarnings.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
                <Calendar className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">今月の収益</p>
                <p className="text-2xl font-bold text-foreground">¥{stats.thisMonth.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10">
                <BarChart3 className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">平均時給</p>
                <p className="text-2xl font-bold text-foreground">
                  ¥{Math.round(stats.thisMonth / stats.hoursWorked).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Earnings Chart */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">月別収益</h3>
          <div className="flex items-end gap-2 h-48">
            {[35, 48, 62, 45, 78, 92, 85, 95, 72, 88, 105, 127].map((value, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-accent to-accent/60 rounded-t transition-all hover:from-accent/90"
                  style={{ height: `${(value / 130) * 100}%` }}
                />
                <span className="text-[10px] text-muted-foreground">
                  {["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border p-5">
            <h3 className="text-lg font-semibold text-foreground">取引履歴</h3>
          </div>
          <div className="divide-y divide-border">
            {recentActivity
              .filter((a) => a.amount > 0)
              .map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.date}</p>
                    </div>
                  </div>
                  <p className="font-bold text-green-600">+¥{activity.amount.toLocaleString()}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
