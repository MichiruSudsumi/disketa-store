import { useMemo, useState } from "react"
import { GAMES, CATEGORIES, TABS } from "@/content"
import { GameCard } from "@/components/GameCard"
import { cn } from "@/lib/utils"

export function Showcase() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("new")
  const [category, setCategory] = useState("Все")

  const activeTab = TABS.find((t) => t.id === tab) ?? TABS[0]

  const games = useMemo(() => {
    const list = activeTab.gameIds
      .map((id) => GAMES.find((g) => g.id === id))
      .filter((g): g is (typeof GAMES)[number] => Boolean(g))
    return category === "Все" ? list : list.filter((g) => g.genre === category)
  }, [activeTab, category])

  return (
    <section id="showcase" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Каталог</h2>
          <p className="mt-1 text-sm text-muted-foreground">Новинки, хиты и предзаказы — с ценами и мгновенной выдачей ключей</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
                tab === t.id ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:border-primary/50"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div id="catalog" className="scrollbar-thin mb-7 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn(
              "whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
              category === c
                ? "border-primary bg-primary/15 text-primary"
                : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {games.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          В этом разделе пока нет игр жанра «{category}». Попробуйте другую вкладку или жанр.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {games.map((g) => (
            <GameCard key={`${tab}-${g.id}`} game={g} />
          ))}
        </div>
      )}
    </section>
  )
}
