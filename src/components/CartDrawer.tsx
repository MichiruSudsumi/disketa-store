import { useEffect } from "react"
import { ArrowRight, CheckCircle2, ShoppingCart, Trash2, X } from "lucide-react"
import { useStore } from "@/cart-context"
import { formatPrice } from "@/lib/utils"

export function CartDrawer() {
  const {
    cart,
    panel,
    setPanel,
    removeFromCart,
    clearCart,
    cartTotal,
    checkout,
    lastOrder,
    clearLastOrder,
    user,
  } = useStore()

  const open = panel === "cart"

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [setPanel])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  if (!open) return null

  const close = () => {
    setPanel(null)
    if (lastOrder) clearLastOrder()
  }

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-label="Корзина">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={close} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-background">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-bold">
            {lastOrder ? "Заказ оформлен" : "Корзина"}
          </h2>
          <button
            onClick={close}
            className="grid h-9 w-9 place-items-center rounded-xl hover:bg-secondary"
            aria-label="Закрыть корзину"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {lastOrder ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <CheckCircle2 className="h-14 w-14 text-primary" />
            <div>
              <p className="font-display text-xl font-bold">Спасибо за покупку!</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Заказ <span className="font-mono font-bold text-primary">{lastOrder.id}</span> оплачен
              </p>
            </div>
            <div className="w-full rounded-2xl border border-border bg-card p-4 text-left">
              {lastOrder.items.map(({ game, qty }) => (
                <div key={game.id} className="flex justify-between gap-3 py-1 text-sm">
                  <span className="truncate">{game.title} × {qty}</span>
                  <span className="shrink-0 font-semibold">{formatPrice(game.price * qty)}</span>
                </div>
              ))}
              <div className="mt-2 flex justify-between border-t border-border pt-2 font-bold">
                <span>Итого</span>
                <span className="text-primary">{formatPrice(lastOrder.total)}</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Ключи отправлены на e-mail{user ? ` ${user.email}` : ""} и сохранены в личном кабинете в «Истории заказов».
            </p>
            <button
              onClick={() => {
                clearLastOrder()
                setPanel("profile")
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary/10"
            >
              Открыть личный кабинет <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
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
                <button
                  onClick={checkout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-bold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Перейти к оформлению <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  )
}
