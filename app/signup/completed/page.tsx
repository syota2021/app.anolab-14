"use client"
import { useState, useEffect } from "react"
import { PartyPopper, Star, Tags, X, Briefcase, GraduationCap, Award, Medal, ChevronRight, Search, Check, TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"
import * as Popover from "@radix-ui/react-popover"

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
}

interface Certification {
  id: string
  name: string
  issuer: string
}

interface AwardItem {
  id: string
  name: string
  issuer: string
}

interface ConfettiPiece {
  id: number
  x: number
  y: number
  rotation: number
  color: string
  scale: number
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

interface SubCategory {
  id: string
  label: string
}

interface MidCategory {
  id: string
  label: string
  subCategories: SubCategory[]
}

interface MainCategory {
  id: string
  label: string
  midCategories: MidCategory[]
}

const EXPERTISE_OPTIONS: MainCategory[] = [
  {
    id: "technology",
    label: "技術",
    midCategories: [
      {
        id: "programming",
        label: "プログラミング",
        subCategories: [
          { id: "python", label: "Python" },
          { id: "javascript", label: "JavaScript" },
          { id: "java", label: "Java" },
          { id: "cpp", label: "C++" },
          { id: "go", label: "Go" },
          { id: "rust", label: "Rust" },
        ],
      },
      {
        id: "data-analysis",
        label: "データ分析",
        subCategories: [
          { id: "sql", label: "SQL" },
          { id: "excel", label: "Excel" },
          { id: "tableau", label: "Tableau" },
          { id: "powerbi", label: "Power BI" },
          { id: "r", label: "R" },
        ],
      },
      {
        id: "machine-learning",
        label: "機械学習",
        subCategories: [
          { id: "scikit-learn", label: "scikit-learn" },
          { id: "pytorch", label: "PyTorch" },
          { id: "tensorflow", label: "TensorFlow" },
          { id: "xgboost", label: "XGBoost" },
        ],
      },
      {
        id: "ai-deep-learning",
        label: "AI/深層学習",
        subCategories: [
          { id: "nlp", label: "自然言語処理" },
          { id: "cv", label: "コンピュータビジョン" },
          { id: "llm", label: "大規模言語モデル" },
          { id: "generative-ai", label: "生成AI" },
        ],
      },
      {
        id: "cloud",
        label: "クラウド",
        subCategories: [
          { id: "aws", label: "AWS" },
          { id: "gcp", label: "GCP" },
          { id: "azure", label: "Azure" },
          { id: "docker", label: "Docker" },
          { id: "kubernetes", label: "Kubernetes" },
        ],
      },
      {
        id: "security",
        label: "セキュリティ",
        subCategories: [
          { id: "network-security", label: "ネットワークセキュリティ" },
          { id: "cybersecurity", label: "サイバーセキュリティ" },
          { id: "penetration-testing", label: "ペネトレーションテスト" },
        ],
      },
      {
        id: "mobile",
        label: "モバイル開発",
        subCategories: [
          { id: "ios", label: "iOS" },
          { id: "android", label: "Android" },
          { id: "react-native", label: "React Native" },
          { id: "flutter", label: "Flutter" },
        ],
      },
      {
        id: "web",
        label: "Web開発",
        subCategories: [
          { id: "react", label: "React" },
          { id: "vue", label: "Vue.js" },
          { id: "angular", label: "Angular" },
          { id: "nextjs", label: "Next.js" },
          { id: "nodejs", label: "Node.js" },
        ],
      },
    ],
  },
  {
    id: "creative",
    label: "クリエイティブ",
    midCategories: [
      {
        id: "design",
        label: "デザイン",
        subCategories: [
          { id: "graphic-design", label: "グラフィックデザイン" },
          { id: "brand-design", label: "ブランドデザイン" },
          { id: "print-design", label: "印刷デザイン" },
        ],
      },
      {
        id: "ui-ux",
        label: "UI/UX",
        subCategories: [
          { id: "ui-design", label: "UIデザイン" },
          { id: "ux-design", label: "UXデザイン" },
          { id: "prototyping", label: "プロトタイピング" },
          { id: "figma", label: "Figma" },
        ],
      },
      {
        id: "illustration",
        label: "イラスト",
        subCategories: [
          { id: "digital-illustration", label: "デジタルイラスト" },
          { id: "character-design", label: "キャラクターデザイン" },
        ],
      },
      {
        id: "video",
        label: "動画編集",
        subCategories: [
          { id: "premiere-pro", label: "Premiere Pro" },
          { id: "after-effects", label: "After Effects" },
          { id: "final-cut", label: "Final Cut Pro" },
        ],
      },
      {
        id: "photography",
        label: "写真撮影",
        subCategories: [
          { id: "portrait", label: "ポートレート" },
          { id: "product", label: "商品撮影" },
          { id: "event", label: "イベント撮影" },
        ],
      },
      {
        id: "3dcg",
        label: "3DCG",
        subCategories: [
          { id: "blender", label: "Blender" },
          { id: "maya", label: "Maya" },
          { id: "cinema4d", label: "Cinema 4D" },
        ],
      },
      {
        id: "music",
        label: "音楽制作",
        subCategories: [
          { id: "composition", label: "作曲" },
          { id: "mixing", label: "ミキシング" },
          { id: "mastering", label: "マスタリング" },
        ],
      },
    ],
  },
  {
    id: "business",
    label: "ビジネス",
    midCategories: [
      {
        id: "marketing",
        label: "マーケティング",
        subCategories: [
          { id: "digital-marketing", label: "デジタルマーケティング" },
          { id: "seo", label: "SEO" },
          { id: "sem", label: "SEM" },
          { id: "sns", label: "SNSマーケティング" },
        ],
      },
      {
        id: "sales",
        label: "営業",
        subCategories: [
          { id: "b2b-sales", label: "B2B営業" },
          { id: "b2c-sales", label: "B2C営業" },
          { id: "account-management", label: "アカウント管理" },
        ],
      },
      {
        id: "strategy",
        label: "経営戦略",
        subCategories: [
          { id: "business-strategy", label: "事業戦略" },
          { id: "product-strategy", label: "プロダクト戦略" },
        ],
      },
      {
        id: "finance",
        label: "財務・会計",
        subCategories: [
          { id: "accounting", label: "会計" },
          { id: "financial-analysis", label: "財務分析" },
          { id: "tax", label: "税務" },
        ],
      },
      {
        id: "hr",
        label: "人事",
        subCategories: [
          { id: "recruitment", label: "採用" },
          { id: "hr-management", label: "人事管理" },
        ],
      },
      {
        id: "legal",
        label: "法務",
        subCategories: [
          { id: "corporate-law", label: "企業法務" },
          { id: "contract", label: "契約業務" },
        ],
      },
      {
        id: "consulting",
        label: "コンサルティング",
        subCategories: [
          { id: "management-consulting", label: "経営コンサルティング" },
          { id: "it-consulting", label: "ITコンサルティング" },
        ],
      },
    ],
  },
  {
    id: "language",
    label: "言語/文章",
    midCategories: [
      {
        id: "translation",
        label: "翻訳",
        subCategories: [
          { id: "japanese-english", label: "日英翻訳" },
          { id: "english-japanese", label: "英日翻訳" },
          { id: "technical-translation", label: "技術翻訳" },
        ],
      },
      {
        id: "writing",
        label: "ライティング",
        subCategories: [
          { id: "article-writing", label: "記事執筆" },
          { id: "blog-writing", label: "ブログ執筆" },
        ],
      },
      {
        id: "editing",
        label: "校正・編集",
        subCategories: [
          { id: "proofreading", label: "校正" },
          { id: "content-editing", label: "コンテンツ編集" },
        ],
      },
      {
        id: "copywriting",
        label: "コピーライティング",
        subCategories: [
          { id: "ad-copy", label: "広告コピー" },
          { id: "web-copy", label: "Webコピー" },
        ],
      },
      {
        id: "technical-writing",
        label: "テクニカルライティング",
        subCategories: [
          { id: "api-docs", label: "APIドキュメント" },
          { id: "user-manual", label: "ユーザーマニュアル" },
        ],
      },
    ],
  },
  {
    id: "medical",
    label: "医療",
    midCategories: [
      {
        id: "medicine",
        label: "医療・医学",
        subCategories: [
          { id: "clinical-research", label: "臨床研究" },
          { id: "medical-writing", label: "医療ライティング" },
          { id: "pharmaceutical", label: "医薬品" },
        ],
      },
    ],
  },
  {
    id: "finance",
    label: "金融",
    midCategories: [
      {
        id: "finance",
        label: "金融",
        subCategories: [
          { id: "investment", label: "投資" },
          { id: "risk-management", label: "リスク管理" },
          { id: "financial-modeling", label: "財務モデリング" },
        ],
      },
    ],
  },
]

export default function CompletedPage() {
  const router = useRouter()
  const [expertises, setExpertises] = useState<string[]>([])
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([])
  const [educations, setEducations] = useState<Education[]>([])
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [awards, setAwards] = useState<AwardItem[]>([])
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])
  const [expandedSection, setExpandedSection] = useState<string | null>("skills")
  const [expandedMainCategory, setExpandedMainCategory] = useState<string | null>(null)
  const [openPopoverMidCategoryId, setOpenPopoverMidCategoryId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [sectionOrder, setSectionOrder] = useState<string[]>(["skills", "work", "education", "certification", "award"])

  const [showIntro, setShowIntro] = useState(true)
  const [showSubMessage, setShowSubMessage] = useState(false)
  const [fadeOutIntro, setFadeOutIntro] = useState(false)

  useEffect(() => {
    // Confetti animation
    const colors = ["#FFD700", "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD", "#98D8C8"]
    const pieces: ConfettiPiece[] = []

    for (let i = 0; i < 100; i++) {
      pieces.push({
        id: i,
        x: Math.random() * 100,
        y: -10 - Math.random() * 20,
        rotation: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        scale: 0.5 + Math.random() * 0.5,
      })
    }
    setConfetti(pieces)

    const subMessageTimer = setTimeout(() => {
      setShowSubMessage(true)
    }, 1800)

    const fadeOutTimer = setTimeout(() => {
      setFadeOutIntro(true)
    }, 4200)

    const hideIntroTimer = setTimeout(() => {
      setShowIntro(false)
      setConfetti([])
    }, 5000)

    return () => {
      clearTimeout(subMessageTimer)
      clearTimeout(fadeOutTimer)
      clearTimeout(hideIntroTimer)
    }
  }, [])

  // Expertise handlers
  const removeExpertise = (expertise: string) => {
    setExpertises(expertises.filter((e) => e !== expertise))
  }

  const toggleExpertise = (expertise: string) => {
    if (expertises.includes(expertise)) {
      setExpertises(expertises.filter((e) => e !== expertise))
    } else {
      setExpertises([...expertises, expertise])
    }
  }

  const toggleMainCategory = (categoryId: string) => {
    if (expandedMainCategory === categoryId) {
      setExpandedMainCategory(null)
      setOpenPopoverMidCategoryId(null)
    } else {
      setExpandedMainCategory(categoryId)
      setOpenPopoverMidCategoryId(null)
    }
  }

  const handleMidCategoryClick = (midCategoryId: string) => {
    setOpenPopoverMidCategoryId(midCategoryId === openPopoverMidCategoryId ? null : midCategoryId)
  }

  // Search and filter logic - returns flat list of searchable items
  const getSearchResults = () => {
    if (!searchQuery.trim()) {
      return []
    }

    const query = searchQuery.toLowerCase()
    const results: Array<{
      mainCategory: string
      midCategory: string
      subCategory: SubCategory
    }> = []

    EXPERTISE_OPTIONS.forEach((mainCategory) => {
      mainCategory.midCategories.forEach((midCategory) => {
        midCategory.subCategories.forEach((subCategory) => {
          if (
            subCategory.label.toLowerCase().includes(query) ||
            midCategory.label.toLowerCase().includes(query) ||
            mainCategory.label.toLowerCase().includes(query)
          ) {
            results.push({
              mainCategory: mainCategory.label,
              midCategory: midCategory.label,
              subCategory,
            })
          }
        })
      })
    })

    return results
  }

  // Get filtered categories for hierarchical view
  const getFilteredCategories = () => {
    if (!searchQuery.trim()) {
      return EXPERTISE_OPTIONS
    }

    const query = searchQuery.toLowerCase()
    return EXPERTISE_OPTIONS.map((mainCategory) => {
      const filteredMidCategories = mainCategory.midCategories
        .map((midCategory) => {
          const filteredSubCategories = midCategory.subCategories.filter(
            (subCategory) =>
              subCategory.label.toLowerCase().includes(query) ||
              midCategory.label.toLowerCase().includes(query) ||
              mainCategory.label.toLowerCase().includes(query)
          )

          if (
            filteredSubCategories.length > 0 ||
            midCategory.label.toLowerCase().includes(query) ||
            mainCategory.label.toLowerCase().includes(query)
          ) {
            return {
              ...midCategory,
              subCategories: filteredSubCategories.length > 0
                ? filteredSubCategories
                : midCategory.subCategories,
            }
          }
          return null
        })
        .filter((mid): mid is MidCategory => mid !== null)

      if (
        filteredMidCategories.length > 0 ||
        mainCategory.label.toLowerCase().includes(query)
      ) {
        return {
          ...mainCategory,
          midCategories: filteredMidCategories.length > 0
            ? filteredMidCategories
            : mainCategory.midCategories,
        }
      }
      return null
    }).filter((main): main is MainCategory => main !== null)
  }

  // Work experience handlers
  const addWorkExperience = () => {
    setWorkExperiences([
      ...workExperiences,
      { id: Date.now().toString(), company: "", jobType: "", yearsOfExperience: "" },
    ])
    setExpandedSection("work")
  }

  const removeWorkExperience = (id: string) => {
    setWorkExperiences(workExperiences.filter((exp) => exp.id !== id))
  }

  const updateWorkExperience = (id: string, field: keyof WorkExperience, value: string) => {
    setWorkExperiences(workExperiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)))
  }

  // Education handlers
  const addEducation = () => {
    setEducations([...educations, { id: Date.now().toString(), school: "", degree: "" }])
    setExpandedSection("education")
  }

  const removeEducation = (id: string) => {
    setEducations(educations.filter((edu) => edu.id !== id))
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducations(educations.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)))
  }

  // Certification handlers
  const addCertification = () => {
    setCertifications([...certifications, { id: Date.now().toString(), name: "", issuer: "" }])
    setExpandedSection("certification")
  }

  const removeCertification = (id: string) => {
    setCertifications(certifications.filter((cert) => cert.id !== id))
  }

  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    setCertifications(certifications.map((cert) => (cert.id === id ? { ...cert, [field]: value } : cert)))
  }

  // Award handlers
  const addAward = () => {
    setAwards([...awards, { id: Date.now().toString(), name: "", issuer: "" }])
    setExpandedSection("award")
  }

  const removeAward = (id: string) => {
    setAwards(awards.filter((award) => award.id !== id))
  }

  const updateAward = (id: string, field: keyof AwardItem, value: string) => {
    setAwards(awards.map((award) => (award.id === id ? { ...award, [field]: value } : award)))
  }

  const handleFinalSubmit = () => {
    router.push("/home")
  }

  const toggleSection = (section: string, addFn: () => void) => {
    if (expandedSection === section) {
      setExpandedSection(null)
    } else {
      if (
        (section === "work" && workExperiences.length === 0) ||
        (section === "education" && educations.length === 0) ||
        (section === "certification" && certifications.length === 0) ||
        (section === "award" && awards.length === 0)
      ) {
        addFn()
      } else {
        setExpandedSection(section)
      }
    }
  }

  const Confetti = () => {
    if (confetti.length === 0) return null

    return (
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="absolute animate-confetti-fall"
            style={{
              left: `${piece.x}%`,
              top: `${piece.y}%`,
              transform: `rotate(${piece.rotation}deg) scale(${piece.scale})`,
              animationDelay: `${piece.id * 0.03}s`,
            }}
          >
            <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: piece.color }} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Confetti />

      {showIntro && (
        <div
          className={`fixed inset-0 z-40 flex items-center justify-center bg-background transition-opacity duration-700 ${
            fadeOutIntro ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="text-center px-6">
            <div className="relative mx-auto mb-8 inline-block">
              {/* Glowing pulse effect */}
              <div className="absolute -inset-4 animate-pulse rounded-full bg-accent/20" />
              <div
                className="absolute -inset-8 animate-ping rounded-full bg-accent/10"
                style={{ animationDuration: "2s" }}
              />
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent/80 shadow-lg shadow-accent/30">
                <PartyPopper
                  className="h-14 w-14 text-accent-foreground animate-bounce"
                  style={{ animationDuration: "1.5s" }}
                />
              </div>
              {/* Floating stars */}
              <Star
                className="absolute -right-2 -top-2 h-7 w-7 animate-bounce text-yellow-500 fill-yellow-500 drop-shadow-lg"
                style={{ animationDelay: "0s", animationDuration: "0.8s" }}
              />
              <Star
                className="absolute -left-4 top-4 h-5 w-5 animate-bounce text-yellow-500 fill-yellow-500 drop-shadow-lg"
                style={{ animationDelay: "0.2s", animationDuration: "0.9s" }}
              />
              <Star
                className="absolute -bottom-1 right-0 h-6 w-6 animate-bounce text-yellow-500 fill-yellow-500 drop-shadow-lg"
                style={{ animationDelay: "0.4s", animationDuration: "1s" }}
              />
              <Star
                className="absolute -right-5 top-14 h-4 w-4 animate-ping text-yellow-400 fill-yellow-400"
                style={{ animationDelay: "0.6s", animationDuration: "1.5s" }}
              />
              <Star
                className="absolute -left-6 bottom-2 h-5 w-5 animate-ping text-yellow-400 fill-yellow-400"
                style={{ animationDelay: "0.8s", animationDuration: "1.8s" }}
              />
            </div>

            <p className="text-xl text-foreground/70 animate-fade-in">おつかれさまです。</p>
            <h1 className="mt-3 text-3xl font-bold text-foreground md:text-4xl animate-fade-in animation-delay-300">
              基本情報の入力が完了しました！
            </h1>

            <p
              className={`mt-6 text-lg text-foreground/60 transition-all duration-500 ${
                showSubMessage ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              追加情報を入力して案件を獲得しましょう。
            </p>
          </div>
        </div>
      )}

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
        <div className="w-full max-w-3xl space-y-4">
          {/* Sections - Dynamically ordered */}
          {sectionOrder.map((sectionId) => {
            if (sectionId === "skills") {
              const isActive = expandedSection === "skills"
              return (
                <div
                  key="skills"
                  className={`rounded-2xl border-2 transition-all ${
                    isActive
                      ? "border-accent/30 bg-gradient-to-br from-accent/5 to-transparent p-6 shadow-sm"
                      : "border-border bg-card p-4"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSection("skills", () => {})}
                    className={`w-full ${isActive ? "" : "flex items-center gap-3"}`}
                  >
                    {isActive ? (
                      <>
                        <div className="flex items-start gap-3 mb-5">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 flex-shrink-0">
                            <Tags className="h-5 w-5 text-accent" />
                          </div>
                          <div className="flex-1">
                            <h2 className="text-lg font-semibold text-foreground mb-3">スキルを追加</h2>
                            <div className="flex items-start gap-2">
                              <TrendingUp className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                              <p className="text-sm font-semibold text-accent leading-relaxed">
                                多くのスキルを設定するほどマッチする案件がおおくなります。
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                          <Tags className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1 text-left">
                          <h3 className="font-medium text-foreground">スキルを追加</h3>
                          <p className="text-xs text-muted-foreground">
                            {expertises.length > 0 ? `${expertises.length}件のスキル` : "クリックして追加"}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </>
                    )}
                  </button>

                  {isActive && (
                    <>
                      {/* Prompt message - Above search */}
                      {!searchQuery.trim() && expertises.length === 0 && (
                        <div className="mt-4 mb-3">
                          <p className="text-xs text-muted-foreground">スキルを選択してください</p>
                        </div>
                      )}

                      {/* Search Bar */}
                      <div className="mt-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="スキルを検索..."
                  className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            {/* Main Categories - Horizontal Layout with Popover */}
            {(!searchQuery.trim() || getSearchResults().length === 0) && (
              <div className="mt-4">
                <div className="flex flex-wrap gap-2">
                  {getFilteredCategories().map((mainCategory) => {
                    const isPopoverOpen = expandedMainCategory === mainCategory.id
                    return (
                      <Popover.Root
                        key={mainCategory.id}
                        open={isPopoverOpen}
                        onOpenChange={(open) => {
                          setExpandedMainCategory(open ? mainCategory.id : null)
                          setOpenPopoverMidCategoryId(null)
                        }}
                      >
                        <Popover.Trigger asChild>
                          <button
                            type="button"
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                              isPopoverOpen
                                ? "bg-accent/20 text-accent border border-accent/30"
                                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground border border-transparent"
                            }`}
                          >
                            {mainCategory.label}
                            <ChevronRight
                              className={`h-3 w-3 transition-transform ${isPopoverOpen ? "rotate-90" : ""}`}
                            />
                          </button>
                        </Popover.Trigger>
                        <Popover.Portal>
                          <Popover.Content
                            className="z-50 w-[400px] rounded-lg border border-border bg-popover p-4 shadow-lg outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
                            sideOffset={8}
                            align="start"
                            side="bottom"
                            collisionPadding={16}
                          >
                            <div className="space-y-3">
                              <div className="text-xs font-medium text-foreground/70 pb-2 border-b border-border">
                                {mainCategory.label}
                              </div>
                              <div className="max-h-[400px] overflow-y-auto pr-1">
                                <div className="flex flex-wrap gap-2">
                                  {mainCategory.midCategories.map((midCategory) => {
                                    const isMidPopoverOpen = openPopoverMidCategoryId === midCategory.id
                                    return (
                                      <Popover.Root
                                        key={midCategory.id}
                                        open={isMidPopoverOpen}
                                        onOpenChange={(open) => setOpenPopoverMidCategoryId(open ? midCategory.id : null)}
                                      >
                                        <Popover.Trigger asChild>
                                          <button
                                            type="button"
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-all ${
                                              isMidPopoverOpen
                                                ? "bg-accent/15 text-accent border border-accent/20"
                                                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-transparent"
                                            }`}
                                          >
                                            {midCategory.label}
                                            <ChevronRight
                                              className={`h-2.5 w-2.5 transition-transform ${isMidPopoverOpen ? "rotate-90" : ""}`}
                                            />
                                          </button>
                                        </Popover.Trigger>
                                        <Popover.Portal>
                                          <Popover.Content
                                            className="z-50 w-[320px] rounded-lg border border-border bg-popover p-4 shadow-lg outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
                                            sideOffset={8}
                                            align="start"
                                            side="right"
                                            collisionPadding={16}
                                          >
                                            <div className="space-y-3">
                                              <div className="text-xs font-medium text-foreground/70 pb-2 border-b border-border">
                                                {mainCategory.label} &gt; {midCategory.label}
                                              </div>
                                              <div className="max-h-[280px] overflow-y-auto pr-1">
                                                <div className="flex flex-wrap gap-1.5">
                                                  {midCategory.subCategories.map((subCategory) => {
                                                    const fullPath = subCategory.label
                                                    const isSelected = expertises.includes(fullPath)
                                                    return (
                                                      <button
                                                        key={subCategory.id}
                                                        type="button"
                                                        onClick={() => {
                                                          toggleExpertise(fullPath)
                                                        }}
                                                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs transition-all ${
                                                          isSelected
                                                            ? "bg-accent text-accent-foreground"
                                                            : "border border-border bg-background text-muted-foreground hover:border-accent hover:text-accent"
                                                        }`}
                                                      >
                                                        {isSelected ? (
                                                          <>
                                                            <Check className="h-3 w-3 flex-shrink-0" />
                                                            <span>{subCategory.label}</span>
                                                          </>
                                                        ) : (
                                                          <>
                                                            <span className="w-3 flex-shrink-0">+</span>
                                                            <span>{subCategory.label}</span>
                                                          </>
                                                        )}
                                                      </button>
                                                    )
                                                  })}
                                                </div>
                                              </div>
                                            </div>
                                            <Popover.Arrow className="fill-popover" />
                                          </Popover.Content>
                                        </Popover.Portal>
                                      </Popover.Root>
                                    )
                                  })}
                                </div>
                              </div>
                            </div>
                            <Popover.Arrow className="fill-popover" />
                          </Popover.Content>
                        </Popover.Portal>
                      </Popover.Root>
                    )
                  })}
                </div>
              </div>
            )}


            {/* Selected expertises - Fixed height container (always same height) */}
            <div className="mt-4 mb-4 h-[120px] flex flex-col border border-border/50 rounded-lg bg-muted/30 backdrop-blur-sm">
              {expertises.length > 0 ? (
                <div className="flex flex-col h-full p-3">
                  <div className="flex items-center justify-between mb-2 flex-shrink-0">
                    <p className="text-xs font-medium text-foreground">
                      選択中 <span className="text-accent font-semibold">{expertises.length}</span> 件
                    </p>
                    <button
                      type="button"
                      onClick={() => setExpertises([])}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-background/50"
                    >
                      すべてクリア
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
                    <div className="flex flex-wrap gap-2">
                      {expertises.map((expertise) => (
                        <span
                          key={expertise}
                          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground shadow-sm"
                        >
                          {expertise}
                          <button
                            type="button"
                            onClick={() => removeExpertise(expertise)}
                            className="hover:opacity-70 transition-opacity"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-xs text-muted-foreground">スキルを選択してください</p>
                </div>
              )}
            </div>

            {/* Search Results - Direct Selection */}
            {searchQuery.trim() && getSearchResults().length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-xs text-muted-foreground">
                  検索結果 ({getSearchResults().length}件):
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {getSearchResults().map((result, index) => {
                    const isSelected = expertises.includes(result.subCategory.label)
                    return (
                      <button
                        key={`${result.subCategory.id}-${index}`}
                        type="button"
                        onClick={() => toggleExpertise(result.subCategory.label)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs transition-all ${
                          isSelected
                            ? "bg-accent text-accent-foreground"
                            : "border border-border bg-background text-muted-foreground hover:border-accent hover:text-accent"
                        }`}
                        title={`${result.mainCategory} > ${result.midCategory} > ${result.subCategory.label}`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3 w-3 flex-shrink-0" />
                            <span>{result.subCategory.label}</span>
                          </>
                        ) : (
                          <>
                            <span className="w-3 flex-shrink-0">+</span>
                            <span>{result.subCategory.label}</span>
                          </>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}


            {/* No search results message */}
            {searchQuery.trim() && getSearchResults().length === 0 && (
              <div className="mt-5 text-center py-8 text-sm text-muted-foreground">
                検索結果が見つかりませんでした
              </div>
            )}
                    </>
                  )}
                </div>
              )
            }

            if (sectionId === "work") {
              const isActive = expandedSection === "work"
              return (
                <div
                  key="work"
                  className={`rounded-xl border transition-all overflow-hidden ${
                    isActive
                      ? "border-accent/30 bg-card shadow-sm"
                      : "border-border bg-card hover:border-accent/30 hover:shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSection("work", addWorkExperience)}
                    className={`w-full flex items-center gap-3 p-4 text-left ${isActive ? "border-b border-border" : ""}`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-medium text-foreground ${isActive ? "text-lg" : ""}`}>経歴</h3>
                      <p className="text-xs text-muted-foreground">
                        {workExperiences.length > 0 ? `${workExperiences.length}件の経歴` : "クリックして追加"}
                      </p>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 text-muted-foreground transition-transform ${isActive ? "rotate-90" : ""}`}
                    />
                  </button>
                  {isActive && (
                    <div className="p-4 animate-in slide-in-from-top-2 duration-200">
                      {workExperiences.map((exp) => (
                        <div key={exp.id} className="relative rounded-lg bg-muted/50 p-3 mb-2">
                          <button
                            type="button"
                            onClick={() => removeWorkExperience(exp.id)}
                            className="absolute right-2 top-2 text-muted-foreground hover:text-foreground"
                          >
                            <X className="h-3 w-3" />
                          </button>
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => updateWorkExperience(exp.id, "company", e.target.value)}
                            placeholder="会社名"
                            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                          />
                          <div className="mt-2 flex gap-2">
                            <select
                              value={exp.jobType}
                              onChange={(e) => updateWorkExperience(exp.id, "jobType", e.target.value)}
                              className="flex-1 rounded border border-border bg-background px-2 py-1 text-xs focus:outline-none"
                            >
                              <option value="">職種</option>
                              {JOB_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                            <select
                              value={exp.yearsOfExperience}
                              onChange={(e) => updateWorkExperience(exp.id, "yearsOfExperience", e.target.value)}
                              className="flex-1 rounded border border-border bg-background px-2 py-1 text-xs focus:outline-none"
                            >
                              <option value="">経験年数</option>
                              {YEARS_OF_EXPERIENCE.map((years) => (
                                <option key={years} value={years}>
                                  {years}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={addWorkExperience}
                        className="w-full mt-2 rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                      >
                        + 経歴を追加
                      </button>
                    </div>
                  )}
                </div>
              )
            }

            if (sectionId === "education") {
              const isActive = expandedSection === "education"
              return (
                <div
                  key="education"
                  className={`rounded-xl border transition-all overflow-hidden ${
                    isActive
                      ? "border-accent/30 bg-card shadow-sm"
                      : "border-border bg-card hover:border-accent/30 hover:shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSection("education", addEducation)}
                    className={`w-full flex items-center gap-3 p-4 text-left ${isActive ? "border-b border-border" : ""}`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                      <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-medium text-foreground ${isActive ? "text-lg" : ""}`}>学歴</h3>
                      <p className="text-xs text-muted-foreground">
                        {educations.length > 0 ? `${educations.length}件の学歴` : "クリックして追加"}
                      </p>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 text-muted-foreground transition-transform ${isActive ? "rotate-90" : ""}`}
                    />
                  </button>
                  {isActive && (
                    <div className="p-4 animate-in slide-in-from-top-2 duration-200">
                      {educations.map((edu) => (
                    <div key={edu.id} className="relative rounded-lg bg-muted/50 p-3 mb-2">
                      <button
                        type="button"
                        onClick={() => removeEducation(edu.id)}
                        className="absolute right-2 top-2 text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <input
                        type="text"
                        value={edu.school}
                        onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                        placeholder="学校名"
                        className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                      />
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                        placeholder="学部・専攻"
                        className="mt-1 w-full bg-transparent text-xs text-muted-foreground placeholder:text-muted-foreground focus:outline-none"
                      />
                      </div>
                      ))}
                      <button
                        type="button"
                        onClick={addEducation}
                        className="w-full mt-2 rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                      >
                        + 学歴を追加
                      </button>
                    </div>
                  )}
                </div>
              )
            }

            if (sectionId === "certification") {
              const isActive = expandedSection === "certification"
              return (
                <div
                  key="certification"
                  className={`rounded-xl border transition-all overflow-hidden ${
                    isActive
                      ? "border-accent/30 bg-card shadow-sm"
                      : "border-border bg-card hover:border-accent/30 hover:shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSection("certification", addCertification)}
                    className={`w-full flex items-center gap-3 p-4 text-left ${isActive ? "border-b border-border" : ""}`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                      <Award className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-medium text-foreground ${isActive ? "text-lg" : ""}`}>資格</h3>
                      <p className="text-xs text-muted-foreground">
                        {certifications.length > 0 ? `${certifications.length}件の資格` : "クリックして追加"}
                      </p>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 text-muted-foreground transition-transform ${isActive ? "rotate-90" : ""}`}
                    />
                  </button>
                  {isActive && (
                    <div className="p-4 animate-in slide-in-from-top-2 duration-200">
                      {certifications.map((cert) => (
                    <div key={cert.id} className="relative rounded-lg bg-muted/50 p-3 mb-2">
                      <button
                        type="button"
                        onClick={() => removeCertification(cert.id)}
                        className="absolute right-2 top-2 text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <input
                        type="text"
                        value={cert.name}
                        onChange={(e) => updateCertification(cert.id, "name", e.target.value)}
                        placeholder="資格名"
                        className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                      />
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) => updateCertification(cert.id, "issuer", e.target.value)}
                        placeholder="発行機関"
                        className="mt-1 w-full bg-transparent text-xs text-muted-foreground placeholder:text-muted-foreground focus:outline-none"
                      />
                    </div>
                  ))}
                      <button
                        type="button"
                        onClick={addCertification}
                        className="w-full mt-2 rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                      >
                        + 資格を追加
                      </button>
                    </div>
                  )}
                </div>
              )
            }

            if (sectionId === "award") {
              const isActive = expandedSection === "award"
              return (
                <div
                  key="award"
                  className={`rounded-xl border transition-all overflow-hidden ${
                    isActive
                      ? "border-accent/30 bg-card shadow-sm"
                      : "border-border bg-card hover:border-accent/30 hover:shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSection("award", addAward)}
                    className={`w-full flex items-center gap-3 p-4 text-left ${isActive ? "border-b border-border" : ""}`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                      <Medal className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-medium text-foreground ${isActive ? "text-lg" : ""}`}>受賞歴</h3>
                      <p className="text-xs text-muted-foreground">
                        {awards.length > 0 ? `${awards.length}件の受賞歴` : "クリックして追加"}
                      </p>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 text-muted-foreground transition-transform ${isActive ? "rotate-90" : ""}`}
                    />
                  </button>
                  {isActive && (
                    <div className="p-4 animate-in slide-in-from-top-2 duration-200">
                      {awards.map((award) => (
                        <div key={award.id} className="relative rounded-lg bg-muted/50 p-3 mb-2">
                          <button
                            type="button"
                            onClick={() => removeAward(award.id)}
                            className="absolute right-2 top-2 text-muted-foreground hover:text-foreground"
                          >
                            <X className="h-3 w-3" />
                          </button>
                          <input
                            type="text"
                            value={award.name}
                            onChange={(e) => updateAward(award.id, "name", e.target.value)}
                            placeholder="受賞名"
                            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                          />
                          <input
                            type="text"
                            value={award.issuer}
                            onChange={(e) => updateAward(award.id, "issuer", e.target.value)}
                            placeholder="授与機関"
                            className="mt-1 w-full bg-transparent text-xs text-muted-foreground placeholder:text-muted-foreground focus:outline-none"
                          />
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={addAward}
                        className="w-full mt-2 rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                      >
                        + 受賞歴を追加
                      </button>
                    </div>
                  )}
                </div>
              )
            }

            return null
          })}

          {/* Submit button */}
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={handleFinalSubmit}
              className="flex-1 rounded-lg border border-border py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-muted"
            >
              スキップしてダッシュボードへ
            </button>
            <button
              type="button"
              onClick={handleFinalSubmit}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-foreground py-3.5 text-base font-semibold text-background transition-colors hover:bg-foreground/90"
            >
              保存して始める
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
