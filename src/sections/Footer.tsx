import { Mail, MapPin, Phone } from "lucide-react"
import { STORE } from "@/content"
import { Logo } from "@/components/Logo"

const FOOTER_COLS = [
  { title: "Покупателям", links: ["Каталог", "Новинки", "Предзаказы", "Подарочные карты", "Блог"] },
  { title: "Компания", links: ["О магазине", "Партнёрам", "Отзывы", "Вакансии", "Контакты"] },
  { title: "Помощь", links: ["Как активировать ключ", "Возврат средств", "Региональные ограничения", "Публичная оферта", "Политика конфиденциальности"] },
]

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Магазин цифровых игр, ключей и подарочных карт. Официальная поставка, мгновенная доставка, поддержка 24/7.
          </p>
          <div className="mt-5 flex flex-col gap-2.5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> {STORE.phone}</span>
            <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> {STORE.email}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Москва, работаем по всей России и СНГ</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-foreground">{col.title}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="text-sm text-muted-foreground transition-colors hover:text-primary">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row">
          <span>© 2026 {STORE.name}. Демонстрационный макет магазина. Все названия игр вымышлены.</span>
          <span>Оплата: карты · СБП · электронные кошельки</span>
        </div>
      </div>
    </footer>
  )
}
