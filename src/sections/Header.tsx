import { useEffect, useRef, useState } from "react"
import { Heart, Menu, Search, ShoppingCart, User, X, Zap } from "lucide-react"
import { GAMES, NAV, STORE } from "@/content"
import { formatPrice } from "@/lib/utils"
import { useStore } from "@/cart-context"
import { Logo } from "@/components/Logo"

export function Header() {
  const { cartCount, setPanel, favorites } = useStore()
  const [query, setQuery] = useState("")
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  const results = query.trim()
    ? GAMES.filter((g) => g.title.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 6)
    : []

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      {/* верхняя информационная полоса */}
      <div className="bg-primary/10 text-xs text-primary">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5" />
            Ключи доставляются мгновенно — на e-mail и в личный кабинет
          </span>
          <span className="hidden sm:block">{STORE.schedule} · {STORE.phone}</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-5">
          <Logo />

          {/* поиск */}
          <div ref={searchRef} className="relative hidden flex-1 md:block">
            <div className="flex items-center gap-2 rounded-xl border border-input bg-card px-3.5 py-2.5 focus-within:border-primary/60">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSearchOpen(true)
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Найти игру: например, Neon Protocol"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Очистить поиск">
                  <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
            {searchOpen && query.trim() && (
              <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
                {results.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-muted-foreground">
                    Ничего не найдено по запросу «{query}»
                  </div>
                ) : (
                  results.map((g) => (
                    <a
                      key={g.id}
                      href="#showcase"
                      onClick={() => {
                        setSearchOpen(false)
                        setQuery("")
                      }}
                      className="flex items-center gap-3 border-b border-border/60 px-3.5 py-2.5 transition-colors last:border-0 hover:bg-secondary"
                    >
                      <img src={g.cover} alt="" className="h-12 w-8 rounded object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{g.title}</span>
                        <span className="block text-xs text-muted-foreground">{g.genre} · {g.platforms.join(" / ")}</span>
                      </span>
                      <span className="text-sm font-bold text-primary">{formatPrice(g.price)}</span>
                    </a>
                  ))
                )}
              </div>
            )}
          </div>

          <nav className="ml-auto hidden items-center gap-5 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <button
              onClick={() => setPanel("fav")}
              className="relative grid h-10 w-10 place-items-center rounded-xl transition-colors hover:bg-secondary"
              aria-label="Избранное"
            >
              <Heart className="h-5 w-5" />
              {favorites.length > 0 && (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                  {favorites.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setPanel("profile")}
              className="relative grid h-10 w-10 place-items-center rounded-xl transition-colors hover:bg-secondary"
              aria-label="Личный кабинет"
            >
              <User className="h-5 w-5" />
            </button>
            <button
              onClick={() => setPanel("cart")}
              className="relative grid h-10 w-10 place-items-center rounded-xl transition-colors hover:bg-secondary"
              aria-label="Корзина"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-xl transition-colors hover:bg-secondary lg:hidden"
              aria-label="Открыть меню"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* мобильный поиск */}
        <div className="px-4 pb-3 md:hidden">
          <div className="flex items-center gap-2 rounded-xl border border-input bg-card px-3.5 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Найти игру"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          {query.trim() && results.length > 0 && (
            <div className="mt-2 overflow-hidden rounded-xl border border-border bg-popover">
              {results.map((g) => (
                <a
                  key={g.id}
                  href="#showcase"
                  onClick={() => setQuery("")}
                  className="flex items-center gap-3 border-b border-border/60 px-3.5 py-2.5 last:border-0"
                >
                  <img src={g.cover} alt="" className="h-12 w-8 rounded object-cover" />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">{g.title}</span>
                  <span className="text-sm font-bold text-primary">{formatPrice(g.price)}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* мобильное меню */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-background lg:hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <Logo />
            <button
              onClick={() => setMenuOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-xl hover:bg-secondary"
              aria-label="Закрыть меню"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-4 py-4">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-lg font-semibold hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
            <a href="#catalog" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-lg font-semibold text-primary hover:bg-secondary">
              Все игры каталога →
            </a>
          </nav>
          <div className="px-7 text-sm text-muted-foreground">
            {STORE.schedule}
            <br />
            {STORE.phone}
          </div>
        </div>
      )}
    </>
  )
}
