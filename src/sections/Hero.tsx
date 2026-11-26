import { ArrowRight, BadgePercent, ShieldCheck, Timer } from "lucide-react"
import { heroArtUrl } from "@/content"

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-7xl px-4 pt-6 sm:pt-10">
      <div className="relative overflow-hidden rounded-3xl border border-border">
        <img src={heroArtUrl} alt="Акция магазина Disketa" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
        <div className="relative flex min-h-[340px] flex-col justify-center gap-5 p-7 sm:min-h-[420px] sm:p-12">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-foreground">
            <BadgePercent className="h-4 w-4" />
            Распродажа · до −70%
          </span>
          <h1 className="max-w-xl font-display text-3xl font-bold leading-tight sm:text-5xl">
            Лицензионные игры. Ключ — сразу после оплаты.
          </h1>
          <p className="max-w-md text-sm text-white/75 sm:text-base">
            Официальные ключи от дилеров-издателей. Мгновенная доставка на e-mail и в личный кабинет.
            Работает в России и СНГ.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-[0.97]"
            >
              Смотреть скидки <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 font-semibold backdrop-blur transition-colors hover:bg-white/15"
            >
              <ShieldCheck className="h-4 w-4" />
              Как это работает
            </a>
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-white/60">
            <Timer className="h-4 w-4" />
            Акция действует до 30 ноября — цены уже снижены в каталоге
          </div>
        </div>
      </div>
    </section>
  )
}
