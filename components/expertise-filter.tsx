"use client"

import { Check } from "lucide-react"

interface ExpertiseFilterProps {
  selectedSkills: string[]
  onSkillToggle: (skillId: string) => void
  vertical?: boolean
}

const SKILL_OPTIONS = [
  { id: "programming", label: "プログラミング・IT" },
  { id: "medical", label: "医療・ヘルスケア" },
  { id: "legal", label: "法律" },
  { id: "finance", label: "金融・会計" },
  { id: "language", label: "言語・ライティング" },
  { id: "creative", label: "クリエイティブ" },
  { id: "data", label: "データ分析" },
  { id: "business", label: "ビジネス(営業/事務/管理等)" },
  { id: "academic", label: "学術" },
  { id: "other", label: "その他" },
]

export function ExpertiseFilter({ selectedSkills, onSkillToggle, vertical = false }: ExpertiseFilterProps) {
  return (
    <div className={vertical ? "flex flex-col gap-0.5" : "flex flex-wrap gap-2"}>
      {SKILL_OPTIONS.map((skill) => {
        const isSelected = selectedSkills.includes(skill.id)
        return (
          <button
            key={skill.id}
            onClick={() => onSkillToggle(skill.id)}
            className={
              vertical
                ? `flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] transition-colors text-left ${
                    isSelected
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`
                : `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`
            }
          >
            {isSelected && <Check className="h-3.5 w-3.5" />}
            {skill.label}
          </button>
        )
      })}
    </div>
  )
}

export { SKILL_OPTIONS }
