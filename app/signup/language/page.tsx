"use client"

import type React from "react"
import { useState } from "react"
import { User, MapPin, Languages, Check, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

interface LanguageWithFluency {
  language: string
  fluency: string
}

const LANGUAGES = [
  "日本語",
  "英語",
  "中国語",
  "韓国語",
  "スペイン語",
  "フランス語",
  "ドイツ語",
  "ポルトガル語",
  "イタリア語",
  "ロシア語",
]

const FLUENCY_LEVELS = ["ネイティブ", "ビジネス上級", "ビジネス中級", "日常会話"]

const profileSteps = [
  { id: 1, label: "本名・生年月日", icon: User },
  { id: 2, label: "住所", icon: MapPin },
  { id: 3, label: "言語", icon: Languages },
  { id: 4, label: "完了", icon: Check },
]

export default function LanguagePage() {
  const router = useRouter()
  const [selectedLanguages, setSelectedLanguages] = useState<LanguageWithFluency[]>([])

  const toggleLanguage = (language: string) => {
    setSelectedLanguages((prev) => {
      const exists = prev.find((l) => l.language === language)
      if (exists) {
        return prev.filter((l) => l.language !== language)
      } else {
        return [...prev, { language, fluency: "日常会話" }]
      }
    })
  }

  const updateFluency = (language: string, fluency: string) => {
    setSelectedLanguages((prev) => prev.map((l) => (l.language === language ? { ...l, fluency } : l)))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedLanguages.length > 0) {
      sessionStorage.setItem("signupLanguages", JSON.stringify(selectedLanguages))
      router.push("/signup/completed")
    }
  }

  const ProgressBar = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {profileSteps.map((profileStep, index) => {
          const isActive = profileStep.id === 3
          const isCompleted = profileStep.id < 3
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
                <div
                  className={`mx-2 h-0.5 w-12 md:w-20 transition-colors duration-300 ${profileStep.id < 3 ? "bg-accent" : "bg-muted"}`}
                />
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

          <h1 className="text-2xl font-bold text-foreground md:text-3xl">使用言語を選択</h1>
          <p className="mt-2 text-foreground/60">あなたが使用できる言語と流暢さを選択してください。</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground">
                言語<span className="ml-1 text-red-500">*</span>
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {LANGUAGES.map((language) => {
                  const selected = selectedLanguages.find((l) => l.language === language)
                  return (
                    <button
                      key={language}
                      type="button"
                      onClick={() => toggleLanguage(language)}
                      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                        selected
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {language}
                    </button>
                  )
                })}
              </div>
            </div>

            {selectedLanguages.length > 0 && (
              <div className="space-y-3 rounded-lg border border-border p-4">
                <p className="text-sm font-medium text-foreground">選択した言語の流暢さ</p>
                {selectedLanguages.map((item) => (
                  <div key={item.language} className="flex items-center gap-3">
                    <span className="w-24 text-sm text-foreground">{item.language}</span>
                    <select
                      value={item.fluency}
                      onChange={(e) => updateFluency(item.language, e.target.value)}
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      {FLUENCY_LEVELS.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.push("/signup/address")}
                className="flex-1 rounded-lg border border-border py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-muted"
              >
                戻る
              </button>
              <button
                type="submit"
                disabled={selectedLanguages.length === 0}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-foreground py-3.5 text-base font-semibold text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                次へ
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
