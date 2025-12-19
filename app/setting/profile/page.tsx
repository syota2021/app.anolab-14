"use client"

import type React from "react"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { ArrowLeft, Plus, X, ChevronDown, ChevronUp } from "lucide-react"
import Link from "next/link"

interface WorkExperience {
  id: string
  company: string
  jobType: string
  yearsOfExperience: string
}

interface Education {
  id: string
  school: string
  degree: string
  period: string
}

interface Certification {
  id: string
  name: string
  issuer: string
  year: string
}

interface Award {
  id: string
  name: string
  issuer: string
  year: string
}

interface LanguageWithFluency {
  language: string
  fluency: string
}

const JOB_TYPES = [
  "エンジニア",
  "デザイナー",
  "プロダクトマネージャー",
  "データサイエンティスト",
  "マーケター",
  "営業",
  "人事",
  "経理・財務",
  "コンサルタント",
  "ライター・編集",
  "カスタマーサポート",
  "その他",
]

const YEARS_OF_EXPERIENCE = ["1年未満", "1〜2年", "3〜5年", "6〜10年", "11〜15年", "16〜20年", "20年以上"]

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

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    name: "山田 太郎",
    postalCode: "1500002",
    address1: "東京都渋谷区渋谷",
    address2: "1-2-3",
    address3: "渋谷マンション 101号室",
    birthDate: "1990-05-15",
  })

  const [isBasicInfoOpen, setIsBasicInfoOpen] = useState(false)

  const [selectedLanguages, setSelectedLanguages] = useState<LanguageWithFluency[]>([
    { language: "日本語", fluency: "ネイティブ" },
    { language: "英語", fluency: "ビジネス上級" },
  ])

  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([
    {
      id: "1",
      company: "株式会社テック",
      jobType: "エンジニア",
      yearsOfExperience: "6〜10年",
    },
  ])

  const [expertises, setExpertises] = useState<string[]>(["プログラミング", "機械学習"])

  const [educations, setEducations] = useState<Education[]>([
    {
      id: "1",
      school: "東京大学",
      degree: "工学部 情報工学科",
      period: "2010年4月 - 2014年3月",
    },
  ])

  const [certifications, setCertifications] = useState<Certification[]>([])

  const [awards, setAwards] = useState<Award[]>([])

  const [newExpertise, setNewExpertise] = useState("")
  const [isLoadingAddress, setIsLoadingAddress] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handlePostalCodeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "")
    setFormData({ ...formData, postalCode: value })

    if (value.length === 7) {
      setIsLoadingAddress(true)
      try {
        const response = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${value}`)
        const data = await response.json()
        if (data.results && data.results[0]) {
          const result = data.results[0]
          setFormData((prev) => ({
            ...prev,
            address1: `${result.address1}${result.address2}${result.address3}`,
          }))
        }
      } catch (error) {
        console.error("Failed to fetch address:", error)
      } finally {
        setIsLoadingAddress(false)
      }
    }
  }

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

  const addWorkExperience = () => {
    setWorkExperiences([
      ...workExperiences,
      { id: Date.now().toString(), company: "", jobType: "", yearsOfExperience: "" },
    ])
  }

  const removeWorkExperience = (id: string) => {
    setWorkExperiences(workExperiences.filter((exp) => exp.id !== id))
  }

  const updateWorkExperience = (id: string, field: keyof WorkExperience, value: string) => {
    setWorkExperiences(workExperiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)))
  }

  const addExpertise = () => {
    if (newExpertise.trim() && !expertises.includes(newExpertise.trim())) {
      setExpertises([...expertises, newExpertise.trim()])
      setNewExpertise("")
    }
  }

  const removeExpertise = (expertise: string) => {
    setExpertises(expertises.filter((e) => e !== expertise))
  }

  const addEducation = () => {
    setEducations([...educations, { id: Date.now().toString(), school: "", degree: "", period: "" }])
  }

  const removeEducation = (id: string) => {
    setEducations(educations.filter((edu) => edu.id !== id))
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducations(educations.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)))
  }

  const addCertification = () => {
    setCertifications([...certifications, { id: Date.now().toString(), name: "", issuer: "", year: "" }])
  }

  const removeCertification = (id: string) => {
    setCertifications(certifications.filter((cert) => cert.id !== id))
  }

  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    setCertifications(certifications.map((cert) => (cert.id === id ? { ...cert, [field]: value } : cert)))
  }

  const addAward = () => {
    setAwards([...awards, { id: Date.now().toString(), name: "", issuer: "", year: "" }])
  }

  const removeAward = (id: string) => {
    setAwards(awards.filter((award) => award.id !== id))
  }

  const updateAward = (id: string, field: keyof Award, value: string) => {
    setAwards(awards.map((award) => (award.id === id ? { ...award, [field]: value } : award)))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("プロフィールを保存しました")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center gap-4">
          <Link
            href="/setting"
            className="flex items-center justify-center h-10 w-10 rounded-lg border border-border hover:bg-muted transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">プロフィールの編集</h1>
            <p className="mt-1 text-muted-foreground">基本情報と経歴を編集します。</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="rounded-xl border border-border bg-card">
            <button
              type="button"
              onClick={() => setIsBasicInfoOpen(!isBasicInfoOpen)}
              className="w-full flex items-center justify-between p-6"
            >
              <h2 className="text-lg font-semibold text-foreground">基本情報</h2>
              {isBasicInfoOpen ? (
                <ChevronUp className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              )}
            </button>

            {isBasicInfoOpen && (
              <div className="px-6 pb-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    名前<span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    郵便番号<span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handlePostalCodeChange}
                      placeholder="0000000"
                      maxLength={7}
                      required
                      className="w-40 rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    {isLoadingAddress && <span className="text-sm text-muted-foreground">住所を検索中...</span>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    住所1（都道府県・市区町村）<span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    name="address1"
                    value={formData.address1}
                    onChange={handleInputChange}
                    placeholder="郵便番号を入力すると自動入力されます"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">住所2（番地）</label>
                  <input
                    type="text"
                    name="address2"
                    value={formData.address2}
                    onChange={handleInputChange}
                    placeholder="1-2-3"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">住所3（マンション名・部屋番号）</label>
                  <input
                    type="text"
                    name="address3"
                    value={formData.address3}
                    onChange={handleInputChange}
                    placeholder="渋谷マンション 101号室"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    生年月日<span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    言語<span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGES.map((language) => {
                      const selected = selectedLanguages.find((l) => l.language === language)
                      return (
                        <button
                          key={language}
                          type="button"
                          onClick={() => toggleLanguage(language)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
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
                  {selectedLanguages.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {selectedLanguages.map((item) => (
                        <div key={item.language} className="flex items-center gap-3">
                          <span className="text-sm text-foreground w-24">{item.language}</span>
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
                </div>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <h2 className="text-lg font-semibold text-foreground">専門性</h2>

            <div className="flex flex-wrap gap-2">
              {expertises.map((expertise) => (
                <span
                  key={expertise}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium"
                >
                  {expertise}
                  <button type="button" onClick={() => removeExpertise(expertise)} className="hover:text-accent/70">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newExpertise}
                onChange={(e) => setNewExpertise(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addExpertise())}
                placeholder="専門分野を追加"
                className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="button"
                onClick={addExpertise}
                className="px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90"
              >
                追加
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">経歴</h2>
              <button
                type="button"
                onClick={addWorkExperience}
                className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
              >
                <Plus className="h-4 w-4" />
                追加
              </button>
            </div>

            {workExperiences.map((exp) => (
              <div key={exp.id} className="relative rounded-lg border border-border p-4 space-y-3">
                <button
                  type="button"
                  onClick={() => removeWorkExperience(exp.id)}
                  className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="grid gap-3 md:grid-cols-2 pr-8">
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateWorkExperience(exp.id, "company", e.target.value)}
                    placeholder="会社名"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <select
                    value={exp.jobType}
                    onChange={(e) => updateWorkExperience(exp.id, "jobType", e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">職種を選択</option>
                    {JOB_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <select
                  value={exp.yearsOfExperience}
                  onChange={(e) => updateWorkExperience(exp.id, "yearsOfExperience", e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">経験年数を選択</option>
                  {YEARS_OF_EXPERIENCE.map((years) => (
                    <option key={years} value={years}>
                      {years}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            {workExperiences.length === 0 && <p className="text-sm text-muted-foreground">経歴がありません</p>}
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">学歴</h2>
              <button
                type="button"
                onClick={addEducation}
                className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
              >
                <Plus className="h-4 w-4" />
                追加
              </button>
            </div>

            {educations.map((edu) => (
              <div key={edu.id} className="relative rounded-lg border border-border p-4 space-y-3">
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="grid gap-3 md:grid-cols-2 pr-8">
                  <input
                    type="text"
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                    placeholder="学校名"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                    placeholder="学部・学科"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <input
                  type="text"
                  value={edu.period}
                  onChange={(e) => updateEducation(edu.id, "period", e.target.value)}
                  placeholder="期間（例: 2010年4月 - 2014年3月）"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            ))}

            {educations.length === 0 && <p className="text-sm text-muted-foreground">学歴がありません</p>}
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">資格</h2>
              <button
                type="button"
                onClick={addCertification}
                className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
              >
                <Plus className="h-4 w-4" />
                追加
              </button>
            </div>

            {certifications.map((cert) => (
              <div key={cert.id} className="relative rounded-lg border border-border p-4 space-y-3">
                <button
                  type="button"
                  onClick={() => removeCertification(cert.id)}
                  className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="grid gap-3 md:grid-cols-3 pr-8">
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => updateCertification(cert.id, "name", e.target.value)}
                    placeholder="資格名"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => updateCertification(cert.id, "issuer", e.target.value)}
                    placeholder="発行機関"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="text"
                    value={cert.year}
                    onChange={(e) => updateCertification(cert.id, "year", e.target.value)}
                    placeholder="取得年"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
            ))}

            {certifications.length === 0 && <p className="text-sm text-muted-foreground">資格がありません</p>}
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">受賞歴</h2>
              <button
                type="button"
                onClick={addAward}
                className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
              >
                <Plus className="h-4 w-4" />
                追加
              </button>
            </div>

            {awards.map((award) => (
              <div key={award.id} className="relative rounded-lg border border-border p-4 space-y-3">
                <button
                  type="button"
                  onClick={() => removeAward(award.id)}
                  className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="grid gap-3 md:grid-cols-3 pr-8">
                  <input
                    type="text"
                    value={award.name}
                    onChange={(e) => updateAward(award.id, "name", e.target.value)}
                    placeholder="賞名"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="text"
                    value={award.issuer}
                    onChange={(e) => updateAward(award.id, "issuer", e.target.value)}
                    placeholder="授与機関"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="text"
                    value={award.year}
                    onChange={(e) => updateAward(award.id, "year", e.target.value)}
                    placeholder="受賞年"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
            ))}

            {awards.length === 0 && <p className="text-sm text-muted-foreground">受賞歴がありません</p>}
          </div>

          <div className="flex justify-end gap-3">
            <Link
              href="/setting"
              className="px-6 py-2.5 rounded-lg border border-border text-foreground hover:bg-muted transition-colors"
            >
              キャンセル
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors"
            >
              保存する
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
