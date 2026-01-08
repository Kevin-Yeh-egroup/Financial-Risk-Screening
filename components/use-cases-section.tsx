import { Card } from "@/components/ui/card"
import { ClipboardCheck, MessageCircle, ArrowRightLeft, GraduationCap } from "lucide-react"

export function UseCasesSection() {
  const useCases = [
    { icon: ClipboardCheck, label: "初步個案評估" },
    { icon: MessageCircle, label: "財務諮詢輔助" },
    { icon: ArrowRightLeft, label: "社會資源轉介判斷" },
    { icon: GraduationCap, label: "社工與相關專業教育訓練" },
  ]

  return (
    <section className="bg-muted/30 px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">適用情境</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((useCase, index) => (
            <Card
              key={index}
              className="border-2 p-8 text-center transition-all hover:border-primary/50 hover:shadow-md"
            >
              <useCase.icon className="mx-auto mb-4 size-12 text-primary" />
              <p className="font-medium text-card-foreground">{useCase.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
