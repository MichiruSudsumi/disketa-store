import { useState, type FormEvent } from "react"
import { CheckCircle2, Mail, Send } from "lucide-react"

export function Subscribe() {
  const [email, setEmail] = useState("")
  const [done, setDone] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.includes("@")) return
    const list = JSON.parse(localStorage.getItem("disketa_subs") || "[]")
    localStorage.setItem("disketa_subs", JSON.stringify([...list, email]))
    setDone(true)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pt-14">
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-8 sm:p-12">
        <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-primary/10 blur-2xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-md">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Скидка 5% за подписку</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Расскажем о крупных распродажах, новых предзаказах и раздачах бонусов. Промокод придёт сразу после подтверждения.
            </p>
          </div>
          {done ? (
            <div className="flex items-center gap-3 rounded-2xl border border-primary/40 bg-background/60 p-5">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-primary" />
              <p className="text-sm">
                <span className="font-bold">Готово!</span> Промокод <span className="font-mono font-bold text-primary">DISKETA5</span> отправлен на {email}
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
              <label className="flex flex-1 items-center gap-2 rounded-xl border border-input bg-background px-4 py-3.5 focus-within:border-primary/60">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ваш e-mail"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </label>
              <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]">
                <Send className="h-4 w-4" /> Получить промокод
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
