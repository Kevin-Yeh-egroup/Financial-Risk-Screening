import { Card } from "@/components/ui/card"
import { Upload, Sparkles, FileCheck } from "lucide-react"

export function StepsSection() {
  const steps = [
    {
      number: "1",
      icon: Upload,
      title: "上傳或輸入資料",
      description: "上傳會談紀錄、逐字稿或財務相關描述，也可直接貼上文字進行分析。",
    },
    {
      number: "2",
      icon: Sparkles,
      title: "AI 智能辨識分析",
      description: "系統自動整合資訊，從財務、家庭、個人多面向進行風險指標分析，不需人工逐條判讀。",
    },
    {
      number: "3",
      icon: FileCheck,
      title: "取得結構化風險結果",
      description: "即時產出風險等級、分數與關鍵指標，協助你快速判斷需要優先關注的風險面向。",
    },
  ]

  return (
    <section className="bg-muted/30 px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            三步驟完成財務風險快篩
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full border-2 p-8 transition-all hover:border-primary/50 hover:shadow-lg">
                <div className="mb-6 flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    {step.number}
                  </div>
                  <step.icon className="mt-2 size-8 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-card-foreground">{step.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{step.description}</p>
              </Card>
              {index < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">
                  <div className="size-8 text-primary">→</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
