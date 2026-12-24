import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export function ButtonLink({
  href,
  children,
  className,
  icon = 'right',
}: {
  href: string
  children: ReactNode
  className?: string
  icon?: 'right' | 'up-right' | 'none'
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-foreground px-6 text-[15px] font-medium tracking-[-0.01em] text-background transition-colors duration-200 hover:bg-foreground/85',
        className,
      )}
    >
      {children}
      {icon === 'right' ? (
        <ArrowRight
          className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : null}
      {icon === 'up-right' ? (
        <ArrowUpRight
          className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : null}
    </Link>
  )
}

export function ArrowLink({
  href,
  children,
  className,
  arrowClassName,
  hiddenUnderline,
}: {
  href: string
  children: ReactNode
  className?: string
  arrowClassName?: string
  hiddenUnderline?: boolean
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium tracking-[-0.01em] text-foreground',
        className,
      )}
    >
      <span className="relative">
        {children}
        {!hiddenUnderline ? (
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-200 ease-out group-hover:scale-x-100"
          />
        ) : null}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={1.75}
        className={cn(
          'size-4 shrink-0 text-subtle transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground',
          arrowClassName,
        )}
      />
    </Link>
  )
}

