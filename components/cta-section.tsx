import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="bg-gradient-to-b from-primary/10 to-primary/5 px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          立即體驗財務風險快篩
        </h2>

        <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground">
          上傳會談紀錄或輸入文字，幾分鐘內，取得清楚的風險判斷依據。
        </p>

        <Button size="lg" className="group min-w-48 gap-2">
          登入後即可開始使用
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  )
}
