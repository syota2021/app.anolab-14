"use client"

import type React from "react"
import { useState } from "react"
import { Check, Home, DollarSign, Globe, Eye, EyeOff, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const benefits = [
    { icon: Globe, text: "英語力不要" },
    { icon: Eye, text: "限定案件がみれる" },
    { icon: Home, text: "完全在宅 好きな時に働ける" },
    { icon: DollarSign, text: "競争力のある時給" },
  ]

  const isPasswordValid = () => {
    const password = formData.password
    if (password.length < 8) return false
    return /[A-Z]/.test(password)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.email && isPasswordValid()) {
      // Store email in sessionStorage for later use
      sessionStorage.setItem("signupEmail", formData.email)
      router.push("/signup/phonenumber")
    }
  }

  const handleGoogleSignup = () => {
    router.push("/signup/phonenumber")
  }

  const handleLinkedInSignup = () => {
    router.push("/signup/phonenumber")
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

      {/* Main Content */}
      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* Left Side - Benefits */}
        <div className="hidden w-1/2 bg-primary p-12 lg:flex lg:flex-col lg:justify-center">
          <div className="mx-auto max-w-md">
            {/* Illustration */}
            <div className="mb-10 flex justify-center">
              <div className="relative">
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
                  <path
                    d="M72 102h16v6H72z"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-foreground"
                    fill="none"
                  />
                  <path
                    d="M75 108h10v4H75z"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-foreground"
                    fill="none"
                  />
                  <path
                    d="M74 65c2-2 5-2 7 0s5 2 7 0"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-foreground/60"
                    fill="none"
                  />
                  <path
                    d="M74 72c2-2 5-2 7 0s5 2 7 0"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-foreground/60"
                    fill="none"
                  />
                </svg>
              </div>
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

            {/* Step indicator */}
            <div className="mt-12">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background text-sm font-medium">
                  1
                </div>
                <div className="mx-2 h-0.5 w-8 bg-foreground/20" />
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground/20 text-foreground/60 text-sm font-medium">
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

        {/* Right Side - Form */}
        <div className="flex w-full items-center justify-center p-6 lg:w-1/2 lg:p-12">
          <div className="w-full max-w-md">
            <h1 className="text-2xl font-bold text-foreground md:text-3xl">アカウント作成</h1>
            <p className="mt-2 text-foreground/60">無料で会員登録して、限定案件にアクセスしましょう。</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground">
                  メールアドレス
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground">
                  パスワード
                </label>
                <div className="relative mt-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 pr-12 text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                    placeholder="8文字以上"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <p className="mt-2 text-xs text-foreground/50">8文字以上、大文字1つを含めてください</p>
              </div>

              <p className="text-xs text-foreground/50">
                登録することで、
                <a href="/terms" className="text-foreground underline hover:no-underline">
                  利用規約
                </a>
                および
                <a href="/privacy" className="text-foreground underline hover:no-underline">
                  プライバシーポリシー
                </a>
                に同意したことになります。
              </p>

              <button
                type="submit"
                disabled={!formData.email || !isPasswordValid()}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-foreground py-3.5 text-base font-semibold text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                次へ
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background px-4 text-foreground/50">または</span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleGoogleSignup}
                className="flex w-full items-center justify-center gap-3 rounded-lg border border-border bg-background py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Googleで登録
              </button>

              <button
                type="button"
                onClick={handleLinkedInSignup}
                className="flex w-full items-center justify-center gap-3 rounded-lg border border-border bg-background py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="#0A66C2">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedInで登録
              </button>
            </div>

            <p className="mt-8 text-center text-sm text-foreground/60">
              すでにアカウントをお持ちですか？{" "}
              <a href="/signin" className="font-medium text-foreground underline hover:no-underline">
                ログイン
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
