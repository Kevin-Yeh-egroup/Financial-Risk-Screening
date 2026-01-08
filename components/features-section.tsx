import { Card } from "@/components/ui/card"
import { BarChart3, Network, ListChecks, Brain } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: BarChart3,
      title: "整體風險概覽",
      items: ["整體財務風險等級（高／中／低）", "風險評分與摘要說明"],
    },
    {
      icon: Network,
      title: "多面向風險分析",
      items: ["財務面向風險判斷", "家庭結構與支持風險", "個人決策與行為風險"],
    },
    {
      icon: ListChecks,
      title: "具體風險指標",
      items: ["關鍵風險項目清單（如：月收支不平衡）", "每項指標皆附風險等級與說明"],
    },
    {
      icon: Brain,
      title: "AI 判斷信賴度",
      items: ["顯示 AI 對判斷結果的信賴程度", "協助專業人員判斷哪些需要再深入確認"],
    },
  ]

  return (
    <section className="px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            AI 能幫你看見什麼
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 p-6 transition-all hover:border-primary/50 hover:shadow-md">
              <feature.icon className="mb-4 size-10 text-primary" />
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">{feature.title}</h3>
              <ul className="space-y-2">
                {feature.items.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
