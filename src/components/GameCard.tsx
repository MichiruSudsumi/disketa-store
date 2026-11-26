import { Heart, ShoppingCart } from "lucide-react"
import type { Game } from "@/content"
import { cn, formatPrice } from "@/lib/utils"
import { useStore } from "@/cart-context"

export function GameCard({ game }: { game: Game }) {
  const { addToCart, setDrawerOpen, favorites, toggleFavorite } = useStore()
  const fav = favorites.includes(game.id)
  const discount = game.oldPrice ? Math.round((1 - game.price / game.oldPrice) * 100) : 0

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50">
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={game.cover}
          alt={game.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        {game.badge && (
          <span
            className={cn(
              "absolute left-2.5 top-2.5 rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide",
              game.badge === "Предзаказ"
                ? "bg-primary text-primary-foreground"
                : game.badge.startsWith("−")
                  ? "bg-destructive text-white"
                  : "bg-white/90 text-black"
            )}
          >
            {game.badge}
          </span>
        )}
        <button
          onClick={() => toggleFavorite(game.id)}
          aria-label={fav ? "Убрать из избранного" : "В избранное"}
          className={cn(
            "absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-black/50 backdrop-blur transition-colors hover:bg-black/70",
            fav && "text-primary"
          )}
        >
          <Heart className="h-4 w-4" fill={fav ? "currentColor" : "none"} />
        </button>
        <div className="absolute inset-x-3 bottom-3">
          <div className="mb-1.5 flex flex-wrap gap-1">
            {game.platforms.map((p) => (
              <span key={p} className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur">
                {p}
              </span>
            ))}
          </div>
          <h3 className="font-display text-sm font-semibold leading-snug">{game.title}</h3>
        </div>
      </div>
      <div className="flex flex-1 items-end justify-between gap-2 p-3">
        <div>
          {game.oldPrice && (
            <div className="text-xs text-muted-foreground line-through">{formatPrice(game.oldPrice)}</div>
          )}
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold">{formatPrice(game.price)}</span>
            {discount > 0 && <span className="text-xs font-bold text-primary">−{discount}%</span>}
          </div>
        </div>
        <button
          onClick={() => {
            addToCart(game)
            setDrawerOpen(true)
          }}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          aria-label={`Купить ${game.title}`}
        >
          <ShoppingCart className="h-[18px] w-[18px]" />
        </button>
      </div>
    </article>
  )
}
