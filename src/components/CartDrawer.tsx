import { X, Trash2, ShoppingCart, ArrowRight } from "lucide-react"
import { useStore } from "@/cart-context"
import { formatPrice } from "@/lib/utils"
import { useEffect } from "react"

export function CartDrawer() {
  const { cart, drawerOpen, setDrawerOpen, removeFromCart, clearCart, cartTotal } = useStore()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [setDrawerOpen])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [drawerOpen])

  if (!drawerOpen) return null

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-label="Корзина">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-background">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-bold">Корзина</h2>
          <button
            onClick={() => setDrawerOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-xl hover:bg-secondary"
            aria-label="Закрыть корзину"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-muted-foreground">
              <ShoppingCart className="h-10 w-10" />
              <p className="text-sm">Пока пусто. Добавьте игру из каталога —<br />ключ придёт мгновенно после оплаты.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {cart.map(({ game, qty }) => (
                <li key={game.id} className="flex gap-3 rounded-xl border border-border bg-card p-3">
                  <img src={game.cover} alt="" className="h-20 w-14 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{game.title}</div>
                    <div className="text-xs text-muted-foreground">{game.platforms.join(" / ")} · {game.genre}</div>
                    <div className="mt-1 text-sm font-bold text-primary">{formatPrice(game.price)} × {qty}</div>
                  </div>
                  <button
                    onClick={() => removeFromCart(game.id)}
                    className="self-start text-muted-foreground transition-colors hover:text-destructive"
                    aria-label={`Убрать ${game.title} из корзины`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-border px-5 py-4">
            <div className="mb-1 flex justify-between text-sm text-muted-foreground">
              <span>Товары: {cart.reduce((s, i) => s + i.qty, 0)}</span>
              <button onClick={clearCart} className="hover:text-destructive">Очистить</button>
            </div>
            <div className="mb-4 flex justify-between text-lg font-extrabold">
              <span>Итого</span>
              <span className="text-primary">{formatPrice(cartTotal)}</span>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-bold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]">
              Перейти к оформлению <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
