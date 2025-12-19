"use client"

import type React from "react"
import { useState } from "react"
import { User, MapPin, Languages, Check, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

const profileSteps = [
  { id: 1, label: "本名・生年月日", icon: User },
  { id: 2, label: "住所", icon: MapPin },
  { id: 3, label: "言語", icon: Languages },
  { id: 4, label: "完了", icon: Check },
]

export default function AddressPage() {
  const router = useRouter()
  const [postalCode, setPostalCode] = useState("")
  const [address1, setAddress1] = useState("")
  const [address2, setAddress2] = useState("")
  const [address3, setAddress3] = useState("")
  const [isLoadingAddress, setIsLoadingAddress] = useState(false)

  const handlePostalCodeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "")
    setPostalCode(value)

    if (value.length === 7) {
      setIsLoadingAddress(true)
      try {
        const response = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${value}`)
        const data = await response.json()
        if (data.results && data.results[0]) {
          const result = data.results[0]
          setAddress1(`${result.address1}${result.address2}${result.address3}`)
        }
      } catch (error) {
        console.error("Failed to fetch address:", error)
      } finally {
        setIsLoadingAddress(false)
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (postalCode && address1) {
      sessionStorage.setItem("signupPostalCode", postalCode)
      sessionStorage.setItem("signupAddress1", address1)
      sessionStorage.setItem("signupAddress2", address2)
      sessionStorage.setItem("signupAddress3", address3)
      router.push("/signup/language")
    }
  }

  const ProgressBar = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {profileSteps.map((profileStep, index) => {
          const isActive = profileStep.id === 2
          const isCompleted = profileStep.id < 2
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
                  className={`mx-2 h-0.5 w-12 md:w-20 transition-colors duration-300 ${profileStep.id < 2 ? "bg-accent" : "bg-muted"}`}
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

          <h1 className="text-2xl font-bold text-foreground md:text-3xl">住所を入力</h1>
          <p className="mt-2 text-foreground/60">郵便番号を入力すると、住所が自動入力されます。</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="postalCode" className="block text-sm font-medium text-foreground">
                郵便番号<span className="ml-1 text-red-500">*</span>
              </label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="text"
                  id="postalCode"
                  value={postalCode}
                  onChange={handlePostalCodeChange}
                  maxLength={7}
                  className="w-40 rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  placeholder="0000000"
                  required
                />
                {isLoadingAddress && <span className="text-sm text-muted-foreground">住所を検索中...</span>}
              </div>
            </div>

            <div>
              <label htmlFor="address1" className="block text-sm font-medium text-foreground">
                住所1（都道府県・市区町村）<span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                id="address1"
                value={address1}
                onChange={(e) => setAddress1(e.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                placeholder="郵便番号を入力すると自動入力されます"
                required
              />
            </div>

            <div>
              <label htmlFor="address2" className="block text-sm font-medium text-foreground">
                住所2（番地）
              </label>
              <input
                type="text"
                id="address2"
                value={address2}
                onChange={(e) => setAddress2(e.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                placeholder="1-2-3"
              />
            </div>

            <div>
              <label htmlFor="address3" className="block text-sm font-medium text-foreground">
                住所3（マンション名・部屋番号）
              </label>
              <input
                type="text"
                id="address3"
                value={address3}
                onChange={(e) => setAddress3(e.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                placeholder="渋谷マンション 101号室"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.push("/signup/name")}
                className="flex-1 rounded-lg border border-border py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-muted"
              >
                戻る
              </button>
              <button
                type="submit"
                disabled={!postalCode || !address1}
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
