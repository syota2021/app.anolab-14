"use client"

import type React from "react"
import { ExternalLink } from "lucide-react"
import type { Job } from "@/lib/airtable"

interface JobCardProps extends Job {
  onClick: () => void
}

function getEnglishLevelInfo(englishLevel: string | undefined): { level: string } | null {
  if (!englishLevel) return null

  const match = englishLevel.match(/["「]([^"」]+)["」]/)
  const level = match ? match[1] : englishLevel.replace(/英語力\s*/, "").trim()

  if (!level) return null

  return { level }
}

export function JobCard({ title, company, hourlyRate, tags = [], link, onClick, englishLevel }: JobCardProps) {
  const handleApplyClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer")
    }
  }

  const levelInfo = getEnglishLevelInfo(englishLevel)

  return (
    <div
      onClick={onClick}
      className="group relative flex flex-col rounded-xl border border-border bg-card p-4 transition-all duration-300 ease-out hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 cursor-pointer min-h-[172px] h-full"
    >
      {/* Title */}
      <h3
        className="font-medium text-card-foreground truncate group-hover:text-accent transition-colors duration-300 leading-snug text-[15px]"
        title={title}
      >
        {title}
      </h3>

      {/* Company */}
      <p className="mt-1.5 text-xs text-muted-foreground">{company}</p>

      {/* Spacer to push content to bottom */}
      <div className="flex-1" />

      <div className="mb-2 h-6 flex items-center">
        {levelInfo ? (
          <>
            <span className="text-xs text-muted-foreground">英語力 : </span>
            <span className="inline-flex items-center rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">
              {levelInfo.level}
            </span>
          </>
        ) : (
          <span className="invisible text-xs">placeholder</span>
        )}
      </div>

      <div className="h-6 flex items-center transition-all duration-300 ease-out group-hover:opacity-0 group-hover:-translate-y-2">
        {hourlyRate && (
          <p className="text-base font-semibold text-foreground font-[family-name:var(--font-inter)] tracking-tight">
            {hourlyRate} <span className="text-xs font-normal text-muted-foreground">/ 時給</span>
          </p>
        )}
      </div>

      {/* Buttons positioned absolutely and shown on hover */}
      <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 translate-y-3 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
        <button className="flex-1 rounded-lg border border-border bg-card py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors duration-200 hover:scale-[1.02] active:scale-[0.98]">
          詳細を見る
        </button>
        <button
          onClick={handleApplyClick}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-accent py-2 text-xs font-medium text-accent-foreground transition-all duration-200 hover:bg-accent/90 hover:scale-[1.02] hover:shadow-md hover:shadow-accent/20 active:scale-[0.98]"
        >
          応募する
          <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  )
}
