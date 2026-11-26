import { cn } from "@/lib/utils"

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("h-9 w-9", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#1C4634" />
      <path
        d="M20 12h20l10 10v26a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z"
        fill="#0A0E0C"
      />
      <rect x="32" y="15" width="16" height="11" rx="2" fill="#2BD98A" />
      <rect x="35" y="18" width="6" height="5" rx="1" fill="#0A0E0C" />
      <rect x="20" y="38" width="24" height="3.5" rx="1.75" fill="#2BD98A" />
      <rect x="20" y="45" width="16" height="3.5" rx="1.75" fill="#2BD98A" opacity="0.55" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="leading-none">
        <span className="block font-display text-lg font-bold tracking-wide">DISKETA</span>
        <span className="block text-[11px] text-muted-foreground">магазин игр</span>
      </span>
    </a>
  )
}
