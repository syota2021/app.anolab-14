"use client"

import type React from "react"
import { useState } from "react"
import { Phone, ArrowRight, Loader2, Check, Home, DollarSign, Globe, Eye } from "lucide-react"
import { useRouter } from "next/navigation"

export default function PhoneNumberPage() {
  const router = useRouter()
  const [phone, setPhone] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const benefits = [
    { icon: Globe, text: "英語力不要" },
    { icon: Eye, text: "限定案件がみれる" },
    { icon: Home, text: "完全在宅 好きな時に働ける" },
    { icon: DollarSign, text: "競争力のある時給" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (phone) {
      setIsLoading(true)
      sessionStorage.setItem("signupPhone", phone)
      setTimeout(() => {
        setIsLoading(false)
        router.push("/signup/phoneauth")
      }, 1000)
    }
  }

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

      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* Left Side */}
        <div className="hidden w-1/2 bg-primary p-12 lg:flex lg:flex-col lg:justify-center">
          <div className="mx-auto max-w-md">
            <div className="mb-10 flex justify-center">
              <svg className="h-40 w-40" viewBox="0 0 160 160" fill="none">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="1" className="text-foreground/20" />
                <circle cx="80" cy="80" r="55" stroke="currentColor" strokeWidth="1" className="text-foreground/20" />
                <circle cx="80" cy="80" r="40" stroke="currentColor" strokeWidth="1" className="text-foreground/20" />
                <path
                  d="M80 45c-12 0-22 10-22 22 0 8 4 15 10 19v8c0 2 2 4 4 4h16c2 0 4-2 4-4v-8c6-4 10-11 10-19 0-12-10-22-22-22z"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-foreground"
                  fill="none"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              あなたの専門性で
              <br />
              AIの未来を創る
            </h2>
            <p className="mt-4 text-foreground/70">会員登録で得られるメリット：</p>

            <ul className="mt-6 space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground/10">
                    <Check className="h-4 w-4 text-foreground" />
                  </div>
                  <span className="text-foreground">{benefit.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground/80 text-background text-sm font-medium">
                  <Check className="h-4 w-4" />
                </div>
                <div className="mx-2 h-0.5 w-8 bg-foreground/80" />
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background text-sm font-medium">
                  2
                </div>
              </div>
              <div className="mt-3 flex text-xs text-foreground/60">
                <span className="w-8 text-center">登録</span>
                <span className="mx-2 w-8" />
                <span className="w-8 text-center">認証</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex w-full items-center justify-center p-6 lg:w-1/2 lg:p-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary">
                <Phone className="h-10 w-10 text-foreground" />
              </div>
            </div>

            <h1 className="text-center text-2xl font-bold text-foreground md:text-3xl">電話番号認証</h1>
            <p className="mt-2 text-center text-foreground/60">
              認証コードを送信するために
              <br />
              電話番号を入力してください
            </p>

            <form onSubmit={handleSubmit} className="mt-8">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                  電話番号
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Phone className="h-4 w-4 text-foreground/40" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background py-3 pl-11 pr-4 text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                    placeholder="090-1234-5678"
                    required
                  />
                </div>
                <p className="mt-2 text-xs text-foreground/50">SMS認証コードが送信されます</p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-foreground py-3.5 text-base font-semibold text-background transition-colors hover:bg-foreground/90 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    送信中...
                  </>
                ) : (
                  <>
                    認証コードを送信
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <button
              type="button"
              onClick={() => router.push("/signup")}
              className="mt-4 w-full text-center text-sm text-foreground/60 hover:text-foreground"
            >
              ← 戻る
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
