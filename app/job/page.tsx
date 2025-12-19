import { Suspense } from "react"
import { JobExplore } from "@/components/job-explore"
import { Footer } from "@/components/footer"
import { fetchJobs, fetchJobStats } from "@/lib/airtable"
import Link from "next/link"

export default async function JobPage() {
  const [{ jobs, exchangeRate }, stats] = await Promise.all([fetchJobs(), fetchJobStats()])

  return (
    <div className="min-h-screen bg-background">
      <main>
        <div className="px-4 md:px-6 pt-6 pb-4 max-w-[1340px] mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xl font-bold text-foreground hover:opacity-80 transition-opacity"
          >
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
          </Link>
        </div>
        <Suspense fallback={<div className="px-4 md:px-6 py-12 text-center text-muted-foreground">読み込み中...</div>}>
          <JobExplore jobs={jobs} stats={stats} exchangeRate={exchangeRate} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
