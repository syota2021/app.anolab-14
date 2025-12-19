"use client"

import DashboardLayout from "@/components/dashboard-layout"
import { Clock, ClipboardList, Play, CheckCircle2, Lock } from "lucide-react"
import { qualificationTests } from "@/lib/mock-data"

export default function TestPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">資格テスト</h1>
          <p className="mt-1 text-muted-foreground">テストに合格すると、より高単価のタスクにアクセスできます。</p>
        </div>

        <div className="grid gap-4">
          {qualificationTests.map((test) => (
            <div
              key={test.id}
              className={`rounded-xl border bg-card p-6 transition-shadow ${
                test.status === "locked" ? "border-border/50 opacity-60" : "border-border hover:shadow-md"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-foreground">{test.title}</h3>
                    {test.status === "completed" && (
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 font-medium">
                        <CheckCircle2 className="h-3 w-3" />
                        合格
                      </span>
                    )}
                    {test.status === "locked" && (
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium">
                        <Lock className="h-3 w-3" />
                        ロック中
                      </span>
                    )}
                  </div>
                  {test.requirement && <p className="mt-1 text-xs text-amber-600">{test.requirement}</p>}
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-navy/10 text-navy font-medium">
                      {test.category}
                    </span>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {test.duration}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <ClipboardList className="h-4 w-4" />
                      {test.questions}問
                    </div>
                  </div>
                </div>
                <div className="ml-6 text-right">
                  {test.status === "completed" && test.score && (
                    <>
                      <p className="text-3xl font-bold text-green-600">{test.score}%</p>
                      <p className="text-xs text-muted-foreground">スコア</p>
                    </>
                  )}
                  <p className="mt-2 text-sm text-muted-foreground">
                    合格で <span className="font-bold text-foreground">¥{test.unlocksRate.toLocaleString()}/時給</span>{" "}
                    解放
                  </p>
                  {test.status === "available" && (
                    <button className="mt-4 flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-colors">
                      <Play className="h-4 w-4" />
                      受験する
                    </button>
                  )}
                  {test.status === "completed" && (
                    <button className="mt-4 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted transition-colors">
                      再受験
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
