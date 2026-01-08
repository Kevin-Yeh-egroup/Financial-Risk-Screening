import { Card } from "@/components/ui/card"
import { AlertCircle, FileText, Users, Target } from "lucide-react"

export function ProblemSection() {
  const problems = [
    {
      icon: FileText,
      text: "會談與紀錄內容很多，卻難以快速整理成可判斷風險的重點",
    },
    {
      icon: AlertCircle,
      text: "案家提供的資訊零散，容易遺漏關鍵財務風險",
    },
    {
      icon: Users,
      text: "初期評估高度仰賴經驗，新手與資深社工判斷落差大",
    },
    {
      icon: Target,
      text: "初判不清楚，影響後續介入與資源配置",
    },
  ]

  return (
    <section className="px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            我們在解決什麼問題
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            在實務現場，社工常面臨以下情況：
          </p>
        </div>

        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem, index) => (
            <Card key={index} className="border-2 p-6 transition-all hover:border-primary/50 hover:shadow-md">
              <problem.icon className="mb-4 size-8 text-primary" />
              <p className="text-pretty text-sm leading-relaxed text-card-foreground">{problem.text}</p>
            </Card>
          ))}
        </div>

        <div className="rounded-lg border-2 border-primary/30 bg-primary/5 p-8 text-center">
          <p className="text-pretty text-lg font-semibold text-foreground">
            <strong className="text-primary">財務風險快篩</strong>，協助你在第一時間，把複雜資訊轉為清楚判斷依據。
          </p>
        </div>
      </div>
    </section>
  )
}
