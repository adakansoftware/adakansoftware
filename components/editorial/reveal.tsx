'use client'

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'

type RevealProps = {
  as?: ElementType
  variant?: 'up' | 'fade' | 'clip'
  delay?: number
  className?: string
  style?: CSSProperties
  id?: string
  children: ReactNode
}

export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className, style, id, children }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-in')
      return
    }

    /* A clipped element reports no intersection area, so clip reveals watch their parent box. */
    const watched = variant === 'clip' && el.parentElement ? el.parentElement : el

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    if (el.getBoundingClientRect().top >= window.innerHeight) el.classList.add('reveal-ready')
    observer.observe(watched)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={variant}
      className={className}
      style={{ '--reveal-delay': `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
