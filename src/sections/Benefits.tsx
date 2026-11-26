import { BadgePercent, Headset, KeyRound, Truck } from "lucide-react"

const BENEFITS = [
  { icon: KeyRound, title: "Официальные ключи", text: "Закупаем у дилеров, работающих напрямую с издателями" },
  { icon: Truck, title: "Мгновенная доставка", text: "Ключ на e-mail и в личный кабинет сразу после оплаты" },
  { icon: BadgePercent, title: "Скидки круглый год", text: "Распродажи, бонусы и промокоды для постоянных покупателей" },
  { icon: Headset, title: "Поддержка 24/7", text: "Поможем с выбором, активацией и любым вопросом по заказу" },
]

export function Benefits() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3.5 rounded-2xl border border-border bg-card p-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-bold">{title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{text}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
