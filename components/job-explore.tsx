"use client"

import { useState, useMemo, useEffect } from "react"
import { Search, ChevronLeft, ChevronRight, X, ChevronDown } from "lucide-react"
import { useSearchParams, useRouter } from "next/navigation"
import { JobCard } from "./job-card"
import { JobSlideOver } from "./job-slide-over"
import { ExpertiseFilter } from "./expertise-filter"
import type { Job } from "@/lib/airtable"
import { japaneseIncludes } from "@/lib/japanese-search"

interface JobExploreProps {
  jobs: Job[]
  stats: {
    totalJobs: number
    averageHourlyRate: string | null
    exchangeRate: number
  }
  exchangeRate: number
}

type SortCategory = "trending" | "newest" | "pay"
type SortDirection = "desc" | "asc"

interface SortState {
  category: SortCategory
  direction: SortDirection
}

const JOBS_PER_PAGE = 9

const EXPERTISE_MAPPING: Record<string, string[]> = {
  programming: ["プログラミング・IT", "IT", "プログラミング", "ソフトウェア", "エンジニアリング"],
  medical: ["医療・ヘルスケア", "医療", "ヘルスケア", "医学"],
  legal: ["法律", "法務", "リーガル"],
  finance: ["金融・会計", "金融", "会計", "ファイナンス"],
  language: ["言語・ライティング", "言語", "ライティング", "翻訳", "通訳"],
  creative: ["クリエイティブ", "デザイン", "アート", "映像"],
  data: ["データ分析", "データ", "分析", "アナリティクス"],
  business: ["ビジネス", "営業", "事務", "管理", "オペレーション"],
  academic: ["学術", "研究", "教育", "アカデミック"],
  other: ["その他", "一般", "ジェネラリスト"],
}

// Order is from highest to lowest level for cumulative filtering
const ENGLISH_LEVELS = [
  { id: "native", label: "ネイティブ", airtableValue: "ネイティブ", rank: 4 },
  { id: "business-advanced", label: "ビジネス上級", airtableValue: "ビジネス上級", rank: 3 },
  { id: "daily", label: "日常会話", airtableValue: "日常会話", rank: 2 },
  { id: "none", label: "不要", airtableValue: "不要", rank: 1 },
]

export function JobExplore({ jobs, stats, exchangeRate }: JobExploreProps) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isSlideOverOpen, setIsSlideOverOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortState, setSortState] = useState<SortState>({ category: "trending", direction: "desc" })
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedEnglishLevels, setSelectedEnglishLevels] = useState<string[]>([])
  const [isSortOpen, setIsSortOpen] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("expertise")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setSelectedSkills(parsed.skills || [])
        setSelectedEnglishLevels(parsed.englishLevels || [])
      } catch {
        // ignore
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("expertise", JSON.stringify({ skills: selectedSkills, englishLevels: selectedEnglishLevels }))
  }, [selectedSkills, selectedEnglishLevels])

  useEffect(() => {
    const jobId = searchParams.get("id")
    if (jobId) {
      const job = jobs.find((j) => j.id === jobId)
      if (job) {
        setSelectedJob(job)
        setIsSlideOverOpen(true)
      }
    }
  }, [searchParams, jobs])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, sortState, selectedSkills, selectedEnglishLevels])

  const handleSkillToggle = (skillId: string) => {
    setSelectedSkills((prev) => (prev.includes(skillId) ? prev.filter((s) => s !== skillId) : [...prev, skillId]))
  }

  const handleEnglishLevelToggle = (levelId: string) => {
    setSelectedEnglishLevels((prev) =>
      prev.includes(levelId) ? prev.filter((l) => l !== levelId) : [...prev, levelId],
    )
  }

  const handleClearFilters = () => {
    setSelectedSkills([])
    setSelectedEnglishLevels([])
    setSearchQuery("")
  }

  const filteredJobs = useMemo(() => {
    let result = [...jobs]

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (job) =>
          japaneseIncludes(job.title, query) ||
          japaneseIncludes(job.company, query) ||
          job.tags.some((tag) => japaneseIncludes(tag, query)),
      )
    }

    if (selectedSkills.length > 0) {
      result = result.filter((job) => {
        if (!job.expertise) return false
        const expertiseValue = Array.isArray(job.expertise) ? job.expertise.join(" ") : job.expertise
        const jobExpertise = expertiseValue.toLowerCase()
        return selectedSkills.some((skillId) => {
          const mappedValues = EXPERTISE_MAPPING[skillId] || []
          return mappedValues.some((value) => jobExpertise.includes(value.toLowerCase()))
        })
      })
    }

    if (selectedEnglishLevels.length > 0) {
      const selectedRanks = selectedEnglishLevels.map((levelId) => {
        const level = ENGLISH_LEVELS.find((l) => l.id === levelId)
        return level ? level.rank : 0
      })
      const highestSelectedRank = Math.max(...selectedRanks)

      result = result.filter((job) => {
        if (!job.englishLevel) return false
        const match = job.englishLevel.match(/"([^"]+)"/)
        const extractedLevel = match ? match[1] : job.englishLevel
        const jobLevel = ENGLISH_LEVELS.find((l) => l.airtableValue === extractedLevel)
        if (!jobLevel) return false
        return jobLevel.rank <= highestSelectedRank
      })
    }

    const getMaxRate = (rate: string | null) => {
      if (!rate) return 0
      const matches = rate.match(/[\d,]+/g)
      if (!matches) return 0
      return Math.max(...matches.map((m) => Number.parseInt(m.replace(/,/g, ""), 10)))
    }

    const { category, direction } = sortState

    switch (category) {
      case "newest":
        result = direction === "desc" ? result.reverse() : result
        break
      case "pay":
        result = result.sort((a, b) => {
          const diff = getMaxRate(b.hourlyRate) - getMaxRate(a.hourlyRate)
          return direction === "desc" ? diff : -diff
        })
        break
      case "trending":
      default:
        if (direction === "asc") {
          result = result.reverse()
        }
        break
    }

    return result
  }, [jobs, searchQuery, sortState, selectedSkills, selectedEnglishLevels])

  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE)
  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * JOBS_PER_PAGE
    return filteredJobs.slice(startIndex, startIndex + JOBS_PER_PAGE)
  }, [filteredJobs, currentPage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleJobClick = (job: Job) => {
    setSelectedJob(job)
    setIsSlideOverOpen(true)
    router.push(`/job?id=${job.id}`, { scroll: false })
  }

  const handleClose = () => {
    setSelectedJob(null)
    setIsSlideOverOpen(false)
    window.history.replaceState(null, "", "/job")
  }

  const sortOptions: { category: SortCategory; label: string }[] = [
    { category: "trending", label: "人気順" },
    { category: "newest", label: "新着順" },
    { category: "pay", label: "時給順" },
  ]

  const handleSortClick = (category: SortCategory) => {
    if (sortState.category === category) {
      // Toggle direction if same category
      setSortState({ category, direction: sortState.direction === "desc" ? "asc" : "desc" })
    } else {
      // Switch category with default desc
      setSortState({ category, direction: "desc" })
    }
    setIsSortOpen(false)
  }

  const getCurrentSortLabel = () => {
    const option = sortOptions.find((s) => s.category === sortState.category)
    const arrow = sortState.direction === "desc" ? "↓" : "↑"
    return `${arrow}${option?.label || "人気順"}`
  }

  const hasActiveFilters = selectedSkills.length > 0 || selectedEnglishLevels.length > 0 || searchQuery !== ""

  return (
    <section className="px-4 pt-6 pb-16 md:px-6">
      <div className="max-w-[1340px] mx-auto">
        <div className="mb-3 flex items-center justify-end pr-1">
          <div className="relative">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors"
            >
              {getCurrentSortLabel()}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
            </button>
            {isSortOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsSortOpen(false)} />
                <div className="absolute right-0 top-full z-20 mt-1 w-28 rounded-lg border border-border bg-card py-1 shadow-lg">
                  {sortOptions.map(({ category, label }) => {
                    const isActive = sortState.category === category
                    return (
                      <button
                        key={category}
                        onClick={() => handleSortClick(category)}
                        className={`w-full px-3 py-1.5 text-left text-xs transition-colors ${
                          isActive ? "bg-accent/10 text-accent font-medium" : "text-foreground hover:bg-muted"
                        }`}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex gap-8 items-stretch">
          {/* Left Sidebar - Filters */}
          <aside className="hidden lg:flex lg:flex-col w-52 flex-shrink-0">
            <div className="flex flex-col h-full">
              <div className="space-y-6">
                <div>
                  <label className="block text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    キーワード
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/50" />
                    <input
                      type="text"
                      placeholder="検索..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    英語力
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {ENGLISH_LEVELS.map((level) => (
                      <button
                        key={level.id}
                        onClick={() => handleEnglishLevelToggle(level.id)}
                        className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors text-center ${
                          selectedEnglishLevels.includes(level.id)
                            ? "bg-accent text-accent-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Expertise filter */}
                <div>
                  <label className="block text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    専門分野
                  </label>
                  <ExpertiseFilter selectedSkills={selectedSkills} onSkillToggle={handleSkillToggle} vertical />
                </div>

                {hasActiveFilters && (
                  <button
                    onClick={handleClearFilters}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mt-2"
                  >
                    <X className="h-3.5 w-3.5" />
                    フィルターをクリア
                  </button>
                )}
              </div>

              <div className="flex-1 min-h-4" />
            </div>
          </aside>

          {/* Mobile Filters */}
          <div className="lg:hidden mb-4 flex flex-col gap-3 w-full">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/50" />
              <input
                type="text"
                placeholder="キーワードで検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>
            <div className="overflow-x-auto">
              <div className="flex gap-1.5 pb-1">
                {ENGLISH_LEVELS.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => handleEnglishLevelToggle(level.id)}
                    className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                      selectedEnglishLevels.includes(level.id)
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <ExpertiseFilter selectedSkills={selectedSkills} onSkillToggle={handleSkillToggle} />
            </div>

            {/* Clear filters - positioned at bottom */}
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mt-4 mb-0"
              >
                <X className="h-3.5 w-3.5" />
                フィルターをクリア
              </button>
            )}
          </div>

          {/* Main Content - Job Grid */}
          <div className="flex-1 min-w-0 flex flex-col my-0">
            {paginatedJobs.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 px-0 mx-0 my-0 mr-0 mt-0 py-0">
                {paginatedJobs.map((job) => (
                  <JobCard key={job.id} {...job} onClick={() => handleJobClick(job)} />
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">該当する求人が見つかりませんでした</p>
                <button onClick={handleClearFilters} className="mt-3 text-sm text-accent hover:underline">
                  フィルターをリセット
                </button>
              </div>
            )}

            <div className="flex-1" />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                  const showPage = page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1

                  if (!showPage) {
                    if (page === 2 && currentPage > 3) {
                      return (
                        <span key={page} className="px-1 text-muted-foreground">
                          ...
                        </span>
                      )
                    }
                    if (page === totalPages - 1 && currentPage < totalPages - 2) {
                      return (
                        <span key={page} className="px-1 text-muted-foreground">
                          ...
                        </span>
                      )
                    }
                    return null
                  }

                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                        currentPage === page
                          ? "bg-accent text-accent-foreground"
                          : "border border-border bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      {page}
                    </button>
                  )
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {filteredJobs.length > 0 && (
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <p>
                  {filteredJobs.length} 件中 {(currentPage - 1) * JOBS_PER_PAGE + 1} -{" "}
                  {Math.min(currentPage * JOBS_PER_PAGE, filteredJobs.length)} 件を表示
                </p>
                <p className="text-right py-0 my-0">
                  <span className="font-[family-name:var(--font-inter)]">1 USD = ¥{exchangeRate.toFixed(0)}</span>
                  <span className="opacity-70 ml-1">※10の位で四捨五入</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <JobSlideOver job={selectedJob} isOpen={isSlideOverOpen} onClose={handleClose} />
    </section>
  )
}
