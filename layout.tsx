import type React from "react"
import type { Metadata } from "next"
import { Zen_Kaku_Gothic_New, Inter, IBM_Plex_Mono, Noto_Serif_JP } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const zenKakuGothicNew = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-zen-kaku",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
})

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-noto-serif-jp",
})

export const metadata: Metadata = {
  title: "Annotation Lab - 世界中のアノテーション求人を一つの場所に",
  description:
    "世界中のアノテーション企業の求人を一覧表示。AIの未来を形作る仕事を見つけよう。日本人専門家向けサポートあり。",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body
        className={`${zenKakuGothicNew.variable} ${inter.variable} ${ibmPlexMono.variable} ${notoSerifJP.variable} font-sans antialiased tracking-wide font-light`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
