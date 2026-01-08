import Image from "next/image"

export function ComparisonSection() {
  const benefits = [
    "不只仰賴個人經驗，而是結構化多指標分析",
    "快速完成初判，節省整理與判讀時間",
    "降低遺漏關鍵風險的可能性",
    "讓專業判斷更有依據，而非被 AI 取代",
  ]

  return (
    <section className="bg-gradient-to-b from-primary/5 to-background px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-12 flex flex-col items-center">
          <div className="mb-4 w-full max-w-4xl rounded-lg border-2 border-primary/20 bg-card p-6 shadow-lg">
            <Image 
              src="/risk-sunburst-chart.png" 
              alt="風險旭日圖" 
              width={1200}
              height={1200}
              className="w-full h-auto rounded-md"
            />
          </div>
          <p className="text-lg font-semibold text-foreground">風險旭日圖</p>
        </div>

        <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          和傳統人工評估有什麼不同
        </h2>

        <div className="mb-10 rounded-lg border-2 border-accent/30 bg-accent/10 p-8">
          <p className="text-pretty text-xl font-semibold text-foreground">
            相較於傳統人工評估，財務風險快篩可提升 <span className="text-accent">85%</span> 的風險識別準確率。
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="rounded-lg border bg-card p-6 text-left transition-all hover:border-primary/50 hover:shadow-md"
            >
              <div className="mb-2 flex items-center gap-3">
                <div className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  ✓
                </div>
              </div>
              <p className="text-pretty leading-relaxed text-card-foreground">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
