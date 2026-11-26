import { useState, type FormEvent } from "react"
import { Heart, History, KeyRound, LogOut, Package, ShoppingCart, Trash2, User, Wallet, X } from "lucide-react"
import { GAMES } from "@/content"
import { formatPrice } from "@/lib/utils"
import { useStore } from "@/cart-context"

function Shell({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-label={title}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-background">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-bold">{title}</h2>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-xl hover:bg-secondary"
            aria-label={`Закрыть ${title}`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </aside>
    </div>
  )
}

export function FavoritesPanel() {
  const { favorites, panel, setPanel, toggleFavorite, addToCart } = useStore()
  if (panel !== "fav") return null

  const games = GAMES.filter((g) => favorites.includes(g.id))

  return (
    <Shell title="Избранное" onClose={() => setPanel(null)}>
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {games.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-muted-foreground">
            <Heart className="h-10 w-10" />
            <p className="text-sm">Здесь появятся игры, отмеченные сердечком.<br />Нажмите ♡ на карточке игры, чтобы сохранить её.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {games.map((game) => (
              <li key={game.id} className="flex gap-3 rounded-xl border border-border bg-card p-3">
                <img src={game.cover} alt="" className="h-24 w-16 rounded-lg object-cover" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="truncate text-sm font-semibold">{game.title}</div>
                  <div className="text-xs text-muted-foreground">{game.platforms.join(" / ")} · {game.genre}</div>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="font-bold text-primary">{formatPrice(game.price)}</span>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => addToCart(game)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" /> В корзину
                      </button>
                      <button
                        onClick={() => toggleFavorite(game.id)}
                        className="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:text-destructive"
                        aria-label={`Убрать ${game.title} из избранного`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Shell>
  )
}

export function ProfilePanel() {
  const { user, signIn, signOut, orders, panel, setPanel } = useStore()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  if (panel !== "profile") return null

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.includes("@")) return
    signIn({ name: name.trim() || "Игрок", email })
  }

  const totalSpent = orders.reduce((s, o) => s + o.total, 0)

  return (
    <Shell title="Личный кабинет" onClose={() => setPanel(null)}>
      {!user ? (
        <div className="flex flex-1 flex-col justify-center gap-5 px-7">
          <div className="text-center">
            <span className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
              <User className="h-7 w-7" />
            </span>
            <p className="font-display text-xl font-bold">Вход в Disketa</p>
            <p className="mt-1 text-sm text-muted-foreground">История заказов и ключи привязываются к e-mail</p>
          </div>
          <form onSubmit={submit} className="flex flex-col gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Имя (необязательно)"
              className="rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none focus:border-primary/60"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-mail"
              className="rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none focus:border-primary/60"
            />
            <button className="rounded-xl bg-primary py-3.5 font-bold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]">
              Войти
            </button>
          </form>
          <p className="text-center text-xs text-muted-foreground">Демо-режим: вход без пароля и подтверждений</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="mb-5 flex items-center gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate font-bold">{user.name}</div>
              <div className="truncate text-xs text-muted-foreground">{user.email}</div>
            </div>
            <button
              onClick={signOut}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-muted-foreground hover:bg-secondary hover:text-destructive"
              aria-label="Выйти"
              title="Выйти"
            >
              <LogOut className="h-[18px] w-[18px]" />
            </button>
          </div>

          <div className="mb-6 grid grid-cols-3 gap-2 text-center">
            {[
              { icon: Package, label: "заказов", value: orders.length },
              { icon: KeyRound, label: "ключей", value: orders.reduce((s, o) => s + o.items.reduce((n, i) => n + i.qty, 0), 0) },
              { icon: Wallet, label: "потрачено", value: totalSpent > 0 ? `${(totalSpent / 1000).toFixed(1)}к ₽` : "0 ₽" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-xl border border-border bg-card p-3">
                <Icon className="mx-auto mb-1 h-4 w-4 text-primary" />
                <div className="font-display text-base font-bold">{value}</div>
                <div className="text-[11px] text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>

          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
            <History className="h-4 w-4 text-primary" /> История заказов
          </h3>
          {orders.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Заказов пока нет. Оформите покупку — ключи появятся здесь.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {orders.map((order) => (
                <li key={order.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-mono font-bold text-primary">{order.id}</span>
                    <span className="text-xs text-muted-foreground">{order.date}</span>
                  </div>
                  {order.items.map(({ game, qty }) => (
                    <div key={game.id} className="flex justify-between gap-3 py-0.5 text-sm text-muted-foreground">
                      <span className="truncate">{game.title} × {qty}</span>
                      <span className="shrink-0">{formatPrice(game.price * qty)}</span>
                    </div>
                  ))}
                  <div className="mt-2 flex justify-between border-t border-border pt-2 text-sm font-bold">
                    <span>Итого</span>
                    <span className="text-primary">{formatPrice(order.total)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Shell>
  )
}
