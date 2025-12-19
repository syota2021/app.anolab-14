"use client"

import DashboardLayout from "@/components/dashboard-layout"
import Link from "next/link"

export default function SettingPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">設定</h1>
          <p className="mt-1 text-muted-foreground">アカウント設定とプロフィールを管理します。</p>
        </div>

        <div className="rounded-xl border border-border bg-card divide-y divide-border">
          <div className="p-6">
            <h3 className="font-semibold text-foreground">プロフィール</h3>
            <p className="mt-1 text-sm text-muted-foreground">基本情報を編集します。</p>
            <Link
              href="/setting/profile"
              className="mt-4 inline-block rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              編集する
            </Link>
          </div>
          <div className="p-6">
            <h3 className="font-semibold text-foreground">通知設定</h3>
            <p className="mt-1 text-sm text-muted-foreground">メールやプッシュ通知の設定を変更します。</p>
            <button className="mt-4 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors">
              設定する
            </button>
          </div>
          <div className="p-6">
            <h3 className="font-semibold text-foreground">支払い情報</h3>
            <p className="mt-1 text-sm text-muted-foreground">銀行口座や支払い方法を管理します。</p>
            <button className="mt-4 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors">
              管理する
            </button>
          </div>
          <div className="p-6">
            <h3 className="font-semibold text-red-600">アカウント削除</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              アカウントを完全に削除します。この操作は取り消せません。
            </p>
            <button className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 transition-colors">
              削除する
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
