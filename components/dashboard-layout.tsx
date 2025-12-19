"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Home, ClipboardList, GraduationCap, Wallet, Settings, LogOut, Bell } from "lucide-react"

const navigation = [
  { id: "home", name: "ホーム", icon: Home, href: "/home" },
  { id: "task", name: "タスク", icon: ClipboardList, href: "/task", badge: 3 },
  { id: "test", name: "テスト", icon: GraduationCap, href: "/test" },
  { id: "earning", name: "収益", icon: Wallet, href: "/earning" },
  { id: "setting", name: "設定", icon: Settings, href: "/setting" },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home"
    return pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/home" className="flex items-center gap-2 text-xl font-bold text-foreground">
              <svg className="h-8 w-8" viewBox="0 0 32 32" fill="currentColor">
                <circle cx="16" cy="16" r="14" fill="currentColor" fillOpacity="0.15" />
                <path
                  d="M10 16l4 4 8-8"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="tracking-tight">
                Annotation<span className="font-black">Lab</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center text-sm font-bold text-accent-foreground">
                山
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-foreground">山田 太郎</p>
                <p className="text-xs text-muted-foreground">プログラミング専門家</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-16 h-[calc(100vh-4rem)] w-64 border-r border-border bg-card p-4">
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    {item.name}
                  </div>
                  {item.badge && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground/10 px-1.5 text-xs font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="absolute bottom-4 left-4 right-4">
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
              <LogOut className="h-5 w-5" />
              ログアウト
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
