"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Phone, ArrowRight, Loader2, Check, Home, DollarSign, Globe, Eye } from "lucide-react"
import { useRouter } from "next/navigation"

export default function PhoneAuthPage() {
  const router = useRouter()
  const [verificationCode, setVerificationCode] = useState(["", "", "", "", "", ""])
  const [isLoading, setIsLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(60)
  const [phone, setPhone] = useState("")
  const codeInputRefs = useRef<(HTMLInputElement | null)[]>([])

  const benefits = [
    { icon: Globe, text: "英語力不要" },
    { icon: Eye, text: "限定案件がみれる" },
    { icon: Home, text: "完全在宅 好きな時に働ける" },
    { icon: DollarSign, text: "競争力のある時給" },
  ]

  useEffect(() => {
    const storedPhone = sessionStorage.getItem("signupPhone")
    if (storedPhone) setPhone(storedPhone)
  }, [])

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendTimer])

  const normalizeToHalfWidth = (str: string): string => {
    return str.replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xfee0)).replace(/[^0-9]/g, "")
  }

  const handleCodeChange = (index: number, value: string) => {
    // Normalize to half-width and filter only digits
    const normalizedValue = normalizeToHalfWidth(value)

    if (normalizedValue.length > 1) {
      // Handle paste - fill multiple inputs
      const chars = normalizedValue.slice(0, 6 - index).split("")
      const newCode = [...verificationCode]
      chars.forEach((char, i) => {
        if (index + i < 6) {
          newCode[index + i] = char
        }
      })
      setVerificationCode(newCode)
      const nextIndex = Math.min(index + chars.length, 5)
      codeInputRefs.current[nextIndex]?.focus()
      return
    }

    const newCode = [...verificationCode]
    newCode[index] = normalizedValue
    setVerificationCode(newCode)

    if (normalizedValue && index < 5) {
      codeInputRefs.current[index + 1]?.focus()
    }
  }

  const handleCodeKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !verificationCode[index] && index > 0) {
      codeInputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault()
    const code = verificationCode.join("")
    if (code.length === 6) {
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
        router.push("/signup/name")
      }, 1500)
    }
  }

  const handleResendCode = () => {
    if (resendTimer === 0) {
      setResendTimer(60)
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

            <h1 className="text-center text-2xl font-bold text-foreground md:text-3xl">認証コード確認</h1>
            <p className="mt-2 text-center text-foreground/60">
              <span className="font-medium text-foreground">{phone}</span>
              <br />
              に送信された6桁のコードを入力してください
            </p>

            <form onSubmit={handleVerifyCode} className="mt-8">
              <div className="flex justify-center gap-2">
                {verificationCode.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      codeInputRefs.current[index] = el
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleCodeKeyDown(index, e)}
                    className="h-14 w-12 rounded-lg border-2 border-border bg-background text-center text-xl font-bold text-foreground focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={isLoading || verificationCode.join("").length !== 6}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-foreground py-3.5 text-base font-semibold text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    確認中...
                  </>
                ) : (
                  <>
                    確認
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-foreground/60">
              コードが届きませんか？{" "}
              <button
                type="button"
                onClick={handleResendCode}
                disabled={resendTimer > 0}
                className="font-medium text-foreground underline hover:no-underline disabled:cursor-not-allowed disabled:text-foreground/40 disabled:no-underline"
              >
                {resendTimer > 0 ? `再送信 (${resendTimer}秒)` : "再送信"}
              </button>
            </p>

            <button
              type="button"
              onClick={() => router.push("/signup/phonenumber")}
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
