"use client"

import { useEffect, useCallback } from "react"
import { X, ExternalLink, Building2, Clock, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Job } from "@/lib/airtable"

interface JobSlideOverProps {
  job: Job | null
  isOpen: boolean
  onClose: () => void
}

export function JobSlideOver({ job, isOpen, onClose }: JobSlideOverProps) {
  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  // ESCキーで閉じる
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose()
      }
    }
    if (isOpen) {
      document.addEventListener("keydown", handleEsc)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", handleEsc)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, handleClose])

  if (!isOpen || !job) return null

  return (
    <>
      {/* オーバーレイ - Simplified click handler */}
      <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm" onClick={handleClose} aria-hidden="true" />

      <div
        className="fixed right-0 top-0 z-50 h-full w-full max-w-2xl bg-background shadow-2xl animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ヘッダー */}
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="text-lg font-semibold text-foreground">求人詳細</h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="閉じる"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* コンテンツ */}
        <div className="flex h-[calc(100%-80px)] flex-col overflow-y-auto p-6">
          <div className="flex-1 space-y-6">
            {/* タイトルと会社 */}
            <div>
              <h3 className="text-xl font-semibold text-foreground leading-snug">{job.title}</h3>
              <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span>{job.company}</span>
              </div>
            </div>

            {/* タグ */}
            {job.tags && job.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* 時給 */}
            {job.hourlyRate && (
              <div className="rounded-lg bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Clock className="h-4 w-4" />
                  <span>時給</span>
                </div>
                <p className="text-2xl font-bold text-foreground font-[family-name:var(--font-inter)]">
                  {job.hourlyRate}
                </p>
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                <Briefcase className="h-4 w-4" />
                <span>仕事内容</span>
              </div>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {job.originalDescription || job.description}
              </p>
            </div>
          </div>

          {/* フッター - 応募ボタン */}
          <div className="mt-6 space-y-3 border-t border-border pt-6">
            {job.link ? (
              <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={job.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  応募ページへ
                </a>
              </Button>
            ) : (
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">応募する</Button>
            )}
            <Button type="button" variant="outline" className="w-full bg-transparent" onClick={handleClose}>
              閉じる
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
