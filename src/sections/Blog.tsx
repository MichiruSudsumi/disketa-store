import { ArrowRight } from "lucide-react"
import { BLOG_POSTS } from "@/content"

export function Blog() {
  return (
    <section id="blog" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Свежее в блоге</h2>
          <p className="mt-1 text-sm text-muted-foreground">Гайды по активации, подборки игр и новости релизов</p>
        </div>
        <a href="#blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
          Все публикации <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article key={post.title} className="group flex cursor-pointer flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
            <div className="mb-3 flex items-center gap-2 text-xs">
              <span className="rounded-full bg-primary/15 px-2.5 py-1 font-bold uppercase tracking-wide text-primary">{post.tag}</span>
              <span className="text-muted-foreground">{post.date}</span>
            </div>
            <h3 className="font-display text-base font-semibold leading-snug group-hover:text-primary">{post.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              Читать <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}
