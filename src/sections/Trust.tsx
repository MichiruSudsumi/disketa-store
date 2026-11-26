import { BadgeCheck, CreditCard, KeyRound, Mail, ShieldCheck } from "lucide-react"
import { PUBLISHERS } from "@/content"

const STEPS = [
  { icon: CreditCard, title: "Оплатите заказ", text: "Картой, СБП или кошельком — как удобно. Цена фиксируется сразу." },
  { icon: Mail, title: "Получите ключ мгновенно", text: "Код приходит на e-mail и сохраняется в личном кабинете в разделе «Заказы»." },
  { icon: KeyRound, title: "Активируйте", text: "Введите ключ в Steam, GOG или консоли. Пошаговая инструкция — в каждой карточке игры." },
]

export function Trust() {
  return (
    <section id="how" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Как это работает</h2>
          <p className="mt-1 text-sm text-muted-foreground">От оплаты до запуска игры — три шага и пара минут</p>
          <ol className="mt-7 flex flex-col gap-6">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-4">
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                </span>
                <span>
                  <span className="block font-bold">{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Гарантия возврата.</span> Если ключ не подошёл —
              вернём деньги или заменим товар. Поддержка отвечает круглосуточно.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <BadgeCheck className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold">Официальные ключи от издателей</h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Как и крупные магазины отрасли, мы работаем через официальных дилеров, закупающих ключи напрямую
            у издателей. Региональные ограничения всегда указаны в карточке товара.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {PUBLISHERS.map((p) => (
              <span key={p} className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-muted-foreground">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
