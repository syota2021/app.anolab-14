"use client"

import type React from "react"
import { useState, useRef } from "react"
import { User, MapPin, Languages, Check, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

const profileSteps = [
  { id: 1, label: "本名・生年月日", icon: User },
  { id: 2, label: "住所", icon: MapPin },
  { id: 3, label: "言語", icon: Languages },
  { id: 4, label: "完了", icon: Check },
]

export default function NamePage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [birthYear, setBirthYear] = useState("")
  const [birthMonth, setBirthMonth] = useState("")
  const [birthDay, setBirthDay] = useState("")

  const monthRef = useRef<HTMLInputElement>(null)
  const dayRef = useRef<HTMLInputElement>(null)

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 4)
    setBirthYear(value)
    if (value.length === 4) {
      monthRef.current?.focus()
    }
  }

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 2)
    setBirthMonth(value)
    if (value.length === 2) {
      dayRef.current?.focus()
    }
  }

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 2)
    setBirthDay(value)
  }

  const isFormValid = () => {
    return name && birthYear.length === 4 && birthMonth && birthDay
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isFormValid()) {
      const birthDate = `${birthYear}-${birthMonth.padStart(2, "0")}-${birthDay.padStart(2, "0")}`
      sessionStorage.setItem("signupName", name)
      sessionStorage.setItem("signupBirthDate", birthDate)
      router.push("/signup/address")
    }
  }

  const ProgressBar = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {profileSteps.map((profileStep, index) => {
          const isActive = profileStep.id === 1
          const isCompleted = false
          const Icon = profileStep.icon

          return (
            <div key={profileStep.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                    isCompleted
                      ? "bg-accent text-accent-foreground"
                      : isActive
                        ? "bg-foreground text-background ring-4 ring-foreground/20"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${
                    isActive ? "text-foreground" : isCompleted ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  {profileStep.label}
                </span>
              </div>
              {index < profileSteps.length - 1 && (
                <div className={`mx-2 h-0.5 w-12 md:w-20 transition-colors duration-300 bg-muted`} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
          <a href="/" className="flex items-center gap-2 text-xl font-bold text-foreground">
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
          </a>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-2xl">
          <ProgressBar />

          <h1 className="text-2xl font-bold text-foreground md:text-3xl">基本情報を入力</h1>
          <p className="mt-2 text-foreground/60">まずはお名前と生年月日を教えてください。</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground">
                本名<span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                placeholder="山田 太郎"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">
                生年月日<span className="ml-1 text-red-500">*</span>
              </label>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={birthYear}
                    onChange={handleYearChange}
                    maxLength={4}
                    placeholder="1990"
                    className="w-20 rounded-lg border border-border bg-background px-3 py-3 text-center text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                  <span className="text-foreground/60">年</span>
                </div>
                <div className="flex items-center gap-1">
                  <input
                    ref={monthRef}
                    type="text"
                    inputMode="numeric"
                    value={birthMonth}
                    onChange={handleMonthChange}
                    maxLength={2}
                    placeholder="01"
                    className="w-14 rounded-lg border border-border bg-background px-3 py-3 text-center text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                  <span className="text-foreground/60">月</span>
                </div>
                <div className="flex items-center gap-1">
                  <input
                    ref={dayRef}
                    type="text"
                    inputMode="numeric"
                    value={birthDay}
                    onChange={handleDayChange}
                    maxLength={2}
                    placeholder="01"
                    className="w-14 rounded-lg border border-border bg-background px-3 py-3 text-center text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                  <span className="text-foreground/60">日</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isFormValid()}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-foreground py-3.5 text-base font-semibold text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              次へ
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
