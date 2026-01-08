import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
          <Sparkles className="size-4" />
          <span>多維風險分析｜AI 輔助判讀｜專為社工設計｜隱私優先</span>
        </div>

        <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          財務風險快篩
        </h1>

        <p className="mb-4 text-balance text-xl font-medium text-foreground/90 sm:text-2xl">
          把零散的會談與財務資訊，轉成一眼看懂的風險判斷
        </p>

        <p className="mx-auto mb-10 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          透過上傳會談紀錄、財務資訊，AI 智能整合分析，從{" "}
          <strong className="font-semibold text-foreground">財務、家庭、個人</strong>{" "}
          多維度指標進行風險辨識，協助社工更精準掌握案家真實財務狀況。
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="group min-w-40 gap-2">
            立即體驗
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline" className="min-w-40 bg-transparent">
            了解更多
          </Button>
        </div>
      </div>
    </section>
  )
}
