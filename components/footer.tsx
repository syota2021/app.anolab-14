import { BookOpen } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a
              href="/"
              className="flex items-center gap-2.5 text-xl font-medium text-foreground font-[family-name:var(--font-inter)]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-accent/5">
                <BookOpen className="h-5 w-5 text-accent" />
              </div>
              <span className="tracking-tight">
                Annotation<span className="font-semibold text-accent">Lab</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed font-light">
              世界中のアノテーション求人を一つの場所に。 あなたの専門性を活かして、AIの未来を形作ろう。
            </p>
          </div>
          <div>
            <h4 className="font-medium text-foreground">求人を探す</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  画像アノテーション
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  テキストラベリング
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  音声・動画
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  STEM専門
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-foreground">サポート</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  よくある質問
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  お問い合わせ
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  利用規約
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  プライバシーポリシー
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Annotation Lab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
