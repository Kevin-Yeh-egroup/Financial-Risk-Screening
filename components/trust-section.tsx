import { Card } from "@/components/ui/card"
import { Shield, Lock, Target, Users } from "lucide-react"

export function TrustSection() {
  const trustPoints = [
    {
      icon: Lock,
      text: "僅用於當次分析，不作模型訓練",
    },
    {
      icon: Shield,
      text: "不做行銷、不對外分享資料",
    },
    {
      icon: Target,
      text: "專為社會福利與家庭經濟評估情境設計",
    },
    {
      icon: Users,
      text: "AI 為輔助工具，最終判斷仍由專業人員掌握",
    },
  ]

  return (
    <section className="px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            為什麼社工可以放心使用
          </h2>
        </div>

        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point, index) => (
            <Card
              key={index}
              className="border-2 p-6 text-center transition-all hover:border-primary/50 hover:shadow-md"
            >
              <point.icon className="mx-auto mb-4 size-10 text-primary" />
              <p className="text-pretty text-sm leading-relaxed text-card-foreground">{point.text}</p>
            </Card>
          ))}
        </div>

        <div className="rounded-lg border-2 border-primary/30 bg-primary/5 p-8 text-center">
          <p className="text-pretty text-xl font-semibold text-foreground">
            AI 幫你看得更完整，<span className="text-primary">決定權仍在你手中</span>。
          </p>
        </div>
      </div>
    </section>
  )
}
