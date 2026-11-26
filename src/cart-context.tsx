import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import type { Game } from "@/content"

export interface CartItem {
  game: Game
  qty: number
}

export interface Order {
  id: string
  date: string
  items: CartItem[]
  total: number
}

export interface User {
  name: string
  email: string
}

export type Panel = "cart" | "fav" | "profile" | null

interface StoreState {
  cart: CartItem[]
  favorites: string[]
  orders: Order[]
  user: User | null
  lastOrder: Order | null
  panel: Panel
  addToCart: (game: Game) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  toggleFavorite: (id: string) => void
  setPanel: (panel: Panel) => void
  checkout: () => void
  clearLastOrder: () => void
  signIn: (user: User) => void
  signOut: () => void
  cartCount: number
  cartTotal: number
}

const Ctx = createContext<StoreState | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "") ?? fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => load("disketa_cart", []))
  const [favorites, setFavorites] = useState<string[]>(() => load("disketa_favs", []))
  const [orders, setOrders] = useState<Order[]>(() => load("disketa_orders", []))
  const [user, setUser] = useState<User | null>(() => load("disketa_user", null))
  const [lastOrder, setLastOrder] = useState<Order | null>(null)
  const [panel, setPanel] = useState<Panel>(null)

  useEffect(() => {
    localStorage.setItem("disketa_cart", JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem("disketa_favs", JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem("disketa_orders", JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    if (user) localStorage.setItem("disketa_user", JSON.stringify(user))
    else localStorage.removeItem("disketa_user")
  }, [user])

  const value = useMemo<StoreState>(() => {
    const addToCart = (game: Game) =>
      setCart((prev) => {
        const found = prev.find((i) => i.game.id === game.id)
        if (found) return prev.map((i) => (i.game.id === game.id ? { ...i, qty: i.qty + 1 } : i))
        return [...prev, { game, qty: 1 }]
      })
    const removeFromCart = (id: string) => setCart((prev) => prev.filter((i) => i.game.id !== id))
    const clearCart = () => setCart([])
    const toggleFavorite = (id: string) =>
      setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
    const checkout = () =>
      setCart((prev) => {
        if (prev.length === 0) return prev
        const order: Order = {
          id: "DK-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
          date: new Date().toLocaleDateString("ru-RU", { day: "2-digit", month: "long", year: "numeric" }),
          items: prev,
          total: prev.reduce((s, i) => s + i.qty * i.game.price, 0),
        }
        setOrders((o) => [order, ...o])
        setLastOrder(order)
        return []
      })
    return {
      cart,
      favorites,
      orders,
      user,
      lastOrder,
      panel,
      addToCart,
      removeFromCart,
      clearCart,
      toggleFavorite,
      setPanel,
      checkout,
      clearLastOrder: () => setLastOrder(null),
      signIn: setUser,
      signOut: () => setUser(null),
      cartCount: cart.reduce((s, i) => s + i.qty, 0),
      cartTotal: cart.reduce((s, i) => s + i.qty * i.game.price, 0),
    }
  }, [cart, favorites, orders, user, lastOrder, panel])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useStore outside StoreProvider")
  return ctx
}
