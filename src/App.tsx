import { StoreProvider } from "@/cart-context"
import { CartDrawer } from "@/components/CartDrawer"
import { FavoritesPanel, ProfilePanel } from "@/components/UserDrawer"
import { Header } from "@/sections/Header"
import { Hero } from "@/sections/Hero"
import { Benefits } from "@/sections/Benefits"
import { Showcase } from "@/sections/Showcase"
import { GiftCards } from "@/sections/GiftCards"
import { Trust } from "@/sections/Trust"
import { Blog } from "@/sections/Blog"
import { Subscribe } from "@/sections/Subscribe"
import { Footer } from "@/sections/Footer"

export default function App() {
  return (
    <StoreProvider>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Showcase />
        <GiftCards />
        <Trust />
        <Blog />
        <Subscribe />
      </main>
      <Footer />
      <CartDrawer />
      <FavoritesPanel />
      <ProfilePanel />
    </StoreProvider>
  )
}
