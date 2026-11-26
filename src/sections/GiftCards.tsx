import { ArrowRight, Gift } from "lucide-react"
import { GIFT_CARDS } from "@/content"

export function GiftCards() {
  return (
    <section id="giftcards" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Подарочные карты</h2>
          <p className="mt-1 text-sm text-muted-foreground">Пополнение кошельков и подписки — цифровой код за минуту</p>
        </div>
        <a href="#showcase" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
          Все номиналы <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {GIFT_CARDS.map((card) => (
          <div
            key={card.brand}
            className={`group relative flex aspect-[16/10] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${card.tint} p-4 transition-transform hover:-translate-y-1`}
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/5 transition-transform group-hover:scale-125" />
            <div className="flex items-center gap-2 text-white/90">
              <Gift className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Подарочная карта</span>
            </div>
            <div>
              <div className="font-display text-lg font-bold">{card.brand}</div>
              <div className="text-xs text-white/60">{card.nominal}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
