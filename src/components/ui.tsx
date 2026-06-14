import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function SectionHeading({
  kicker,
  title,
  trailing,
}: {
  kicker: string
  title: string
  trailing?: ReactNode
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <div className="kicker text-accent">{kicker}</div>
        <h2 className="mt-1 text-[26px] font-bold leading-none">{title}</h2>
      </div>
      {trailing && <div className="shrink-0 pb-1">{trailing}</div>}
    </div>
  )
}

export function ExtLink({
  href,
  children,
  variant = 'text',
}: {
  href: string
  children: ReactNode
  variant?: 'text' | 'solid' | 'outline'
}) {
  const base = 'inline-flex items-center gap-1.5 font-medium transition-colors'
  const styles: Record<string, string> = {
    text: 'text-[14px] text-accent-dark underline-offset-2 hover:underline',
    solid: 'rounded-sm bg-ink px-4 text-paper text-[14px] active:scale-[0.98]',
    outline: 'rounded-sm border border-ink/25 px-4 text-ink text-[14px] active:scale-[0.98]',
  }
  const sizing = variant === 'text' ? '' : 'min-h-[44px] py-2'
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles[variant]} ${sizing}`}
    >
      {children}
      <ArrowUpRight size={16} strokeWidth={2.2} />
    </a>
  )
}

export function naviUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
