import { getUsdToJpyRate, formatJpy } from "./exchange-rate"
import { unstable_cache } from "next/cache"

export interface Job {
  id: string
  title: string
  company: string
  hourlyRate: string | null
  hiredCount: number
  referralBonus: number
  oneClickApply: boolean
  tags: string[]
  description?: string
  link?: string
  englishLevel?: string
  expertise?: string
  originalDescription?: string
  sectionOrder?: number
}

export const fallbackJobs: Job[] = [
  {
    id: "1",
    title: "Visual Annotation Expert",
    company: "Scale AI",
    hourlyRate: "¥6,000",
    hiredCount: 49,
    referralBonus: 30000,
    oneClickApply: false,
    tags: ["画像"],
    englishLevel: "Intermediate",
    expertise: "AI",
  },
  {
    id: "2",
    title: "Japanese Language Consultant",
    company: "Appen",
    hourlyRate: "¥3,750 - ¥5,250",
    hiredCount: 127,
    referralBonus: 37500,
    oneClickApply: true,
    tags: ["日本語対応"],
    englishLevel: "Advanced",
    expertise: "Language",
  },
  {
    id: "3",
    title: "Mathematics Labeling Expert",
    company: "Outlier",
    hourlyRate: "¥4,500 - ¥7,500",
    hiredCount: 17,
    referralBonus: 37500,
    oneClickApply: false,
    tags: ["STEM"],
    englishLevel: "Intermediate",
    expertise: "Mathematics",
  },
  {
    id: "4",
    title: "Medical Data Annotator",
    company: "Labelbox",
    hourlyRate: "¥6,750 - ¥9,750",
    hiredCount: 8,
    referralBonus: 45000,
    oneClickApply: false,
    tags: ["医療"],
    englishLevel: "Advanced",
    expertise: "Medical",
  },
  {
    id: "5",
    title: "Generalist Video Captioning",
    company: "Mercor",
    hourlyRate: null,
    hiredCount: 182,
    referralBonus: 30000,
    oneClickApply: true,
    tags: ["動画"],
    englishLevel: "Basic",
    expertise: "Generalist",
  },
  {
    id: "6",
    title: "Legal Document Review",
    company: "Surge AI",
    hourlyRate: "¥7,500 - ¥12,000",
    hiredCount: 5,
    referralBonus: 52500,
    oneClickApply: false,
    tags: ["法律"],
    englishLevel: "Intermediate",
    expertise: "Legal",
  },
]

async function safeAirtableFetch(url: string, token: string): Promise<{ ok: boolean; data: any }> {
  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      next: { revalidate: 300 }, // Use Next.js cache instead of no-store
    })

    if (!res.ok) {
      return { ok: false, data: null }
    }

    const data = await res.json()
    return { ok: true, data }
  } catch (e) {
    return { ok: false, data: null }
  }
}

async function fetchJobsInternal(): Promise<{ jobs: Job[]; error: string | null; exchangeRate: number }> {
  const token = process.env.AIRTABLE_TOKEN
  const baseId = process.env.AIRTABLE_BASE_ID

  const exchangeRate = await getUsdToJpyRate()

  if (!token || !baseId) {
    return { jobs: fallbackJobs, error: "Missing Airtable credentials", exchangeRate }
  }

  const filterFormula = encodeURIComponent(`{掲載状況} = "掲載中"`)
  const baseUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent("求人情報")}?filterByFormula=${filterFormula}`

  let allRecords: any[] = []
  let offset: string | undefined = undefined

  do {
    const url = offset ? `${baseUrl}&offset=${offset}` : baseUrl
    const result = await safeAirtableFetch(url, token)

    if (!result.ok || !result.data) {
      return {
        jobs: fallbackJobs,
        error: "Airtable APIエラー: トークンの権限設定を確認してください",
        exchangeRate,
      }
    }

    const data = result.data

    if (data.records && data.records.length > 0) {
      allRecords = [...allRecords, ...data.records]
    }

    offset = data.offset
  } while (offset)

  if (allRecords.length === 0) {
    return { jobs: fallbackJobs, error: "Airtableにレコードがありません", exchangeRate }
  }

  const jobs = allRecords.map((record: any) => {
    const fields = record.fields
    const minRate = Number.parseFloat(fields["時給最低"]) || 0
    const maxRate = Number.parseFloat(fields["時給最高"]) || 0
    const currency = fields["通貨"] || "USD"

    let hourlyRateJpy: string | null = null

    if (minRate > 0 || maxRate > 0) {
      if (currency === "USD" || currency === "$") {
        if (minRate && maxRate && minRate !== maxRate) {
          hourlyRateJpy = `${formatJpy(minRate * exchangeRate)} - ${formatJpy(maxRate * exchangeRate)}`
        } else if (minRate) {
          hourlyRateJpy = formatJpy(minRate * exchangeRate)
        } else if (maxRate) {
          hourlyRateJpy = formatJpy(maxRate * exchangeRate)
        }
      } else {
        if (minRate && maxRate && minRate !== maxRate) {
          hourlyRateJpy = `${formatJpy(minRate)} - ${formatJpy(maxRate)}`
        } else {
          hourlyRateJpy = formatJpy(minRate || maxRate)
        }
      }
    }

    const referralBonusUsd = fields["紹介ボーナス"] || fields["Referral Bonus"] || 200
    const referralBonusJpy = Math.round(referralBonusUsd * exchangeRate)

    const sectionOrder = Number.parseInt(fields["セクション掲載順"]) || 999

    const rawTags = fields["タグ"] || fields["Tags"] || fields["tags"] || []
    const tags = Array.isArray(rawTags) ? rawTags : []

    return {
      id: record.id,
      title: fields["タイトル(日本語訳)"] || fields["タイトル"] || "Untitled Position",
      company: fields["会社名"] || fields["Company"] || "Various Companies",
      hourlyRate: hourlyRateJpy,
      hiredCount: fields["採用人数"] || Math.floor(Math.random() * 50) + 1,
      referralBonus: referralBonusJpy,
      oneClickApply: fields["1-click apply"] || false,
      tags,
      description: fields["説明"] || fields["Description"] || fields["詳細"] || "",
      link: fields["link"] || fields["Link"] || fields["URL"] || "",
      englishLevel: fields["英語力"] || null,
      expertise: fields["専門分野（AI自動判定）"] || null,
      originalDescription: fields["求人内容原文"] || null,
      sectionOrder,
    }
  })

  jobs.sort((a, b) => (a.sectionOrder || 999) - (b.sectionOrder || 999))

  return { jobs, error: null, exchangeRate }
}

export const fetchJobs = unstable_cache(fetchJobsInternal, ["jobs"], { revalidate: 300 })

async function fetchHomeSectionJobsInternal(): Promise<{ jobs: Job[]; error: string | null; exchangeRate: number }> {
  const token = process.env.AIRTABLE_TOKEN
  const baseId = process.env.AIRTABLE_BASE_ID

  const exchangeRate = await getUsdToJpyRate()

  if (!token || !baseId) {
    return { jobs: fallbackJobs.slice(0, 8), error: "Missing Airtable credentials", exchangeRate }
  }

  const filterFormula = encodeURIComponent(`AND({掲載状況} = "掲載中", FIND("ホームセクション掲載", {セクション掲載}))`)
  const baseUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent("求人情報")}?filterByFormula=${filterFormula}`

  let allRecords: any[] = []
  let offset: string | undefined = undefined

  do {
    const url = offset ? `${baseUrl}&offset=${offset}` : baseUrl
    const result = await safeAirtableFetch(url, token)

    if (!result.ok || !result.data) {
      return {
        jobs: fallbackJobs.slice(0, 8),
        error: "Airtable APIエラー: トークンの権限設定を確認してください",
        exchangeRate,
      }
    }

    const data = result.data

    if (data.records && data.records.length > 0) {
      allRecords = [...allRecords, ...data.records]
    }

    offset = data.offset
  } while (offset)

  if (allRecords.length === 0) {
    return { jobs: fallbackJobs.slice(0, 8), error: null, exchangeRate }
  }

  const jobs = allRecords.map((record: any) => {
    const fields = record.fields
    const minRate = Number.parseFloat(fields["時給最低"]) || 0
    const maxRate = Number.parseFloat(fields["時給最高"]) || 0
    const currency = fields["通貨"] || "USD"

    let hourlyRateJpy: string | null = null

    if (minRate > 0 || maxRate > 0) {
      if (currency === "USD" || currency === "$") {
        if (minRate && maxRate && minRate !== maxRate) {
          hourlyRateJpy = `${formatJpy(minRate * exchangeRate)} - ${formatJpy(maxRate * exchangeRate)}`
        } else if (minRate) {
          hourlyRateJpy = formatJpy(minRate * exchangeRate)
        } else if (maxRate) {
          hourlyRateJpy = formatJpy(maxRate * exchangeRate)
        }
      } else {
        if (minRate && maxRate && minRate !== maxRate) {
          hourlyRateJpy = `${formatJpy(minRate)} - ${formatJpy(maxRate)}`
        } else {
          hourlyRateJpy = formatJpy(minRate || maxRate)
        }
      }
    }

    const referralBonusUsd = fields["紹介ボーナス"] || fields["Referral Bonus"] || 200
    const referralBonusJpy = Math.round(referralBonusUsd * exchangeRate)

    const sectionField = fields["セクション掲載"] || ""
    let homeSectionOrder = 999

    const match = sectionField.match(/ホームセクション掲載(\d+)/)
    if (match) {
      homeSectionOrder = Number.parseInt(match[1], 10)
    }

    const rawTags = fields["タグ"] || fields["Tags"] || fields["tags"] || []
    const tags = Array.isArray(rawTags) ? rawTags : []

    return {
      id: record.id,
      title: fields["タイトル(日本語訳)"] || fields["タイトル"] || "Untitled Position",
      company: fields["会社名"] || fields["Company"] || "Various Companies",
      hourlyRate: hourlyRateJpy,
      hiredCount: fields["採用人数"] || Math.floor(Math.random() * 50) + 1,
      referralBonus: referralBonusJpy,
      oneClickApply: fields["1-click apply"] || false,
      tags,
      description: fields["説明"] || fields["Description"] || fields["詳細"] || "",
      link: fields["link"] || fields["Link"] || fields["URL"] || "",
      englishLevel: fields["英語力"] || null,
      expertise: fields["専門分野（AI自動判定）"] || null,
      originalDescription: fields["求人内容原文"] || null,
      sectionOrder: homeSectionOrder,
    }
  })

  jobs.sort((a, b) => (a.sectionOrder || 999) - (b.sectionOrder || 999))

  return { jobs, error: null, exchangeRate }
}

export const fetchHomeSectionJobs = unstable_cache(fetchHomeSectionJobsInternal, ["home-jobs"], { revalidate: 300 })

export async function fetchJobStats(): Promise<{
  totalJobs: number
  averageHourlyRate: string | null
  exchangeRate: number
}> {
  // Call internal function directly instead of cached version for accurate stats
  const { jobs, exchangeRate } = await fetchJobsInternal()

  const totalJobs = jobs.length

  const jobsWithRates = jobs.filter((job) => job.hourlyRate !== null)

  let averageHourlyRate: string | null = null

  if (jobsWithRates.length > 0) {
    const rates: number[] = []
    jobsWithRates.forEach((job) => {
      if (job.hourlyRate) {
        const matches = job.hourlyRate.match(/[\d,]+/g)
        if (matches) {
          matches.forEach((match) => {
            const num = Number.parseInt(match.replace(/,/g, ""), 10)
            if (!isNaN(num)) {
              rates.push(num)
            }
          })
        }
      }
    })

    if (rates.length > 0) {
      const avg = rates.reduce((a, b) => a + b, 0) / rates.length
      const roundedAvg = Math.round(avg / 100) * 100
      averageHourlyRate = `¥${roundedAvg.toLocaleString()}`
    }
  }

  return { totalJobs, averageHourlyRate, exchangeRate }
}
