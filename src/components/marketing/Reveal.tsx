'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Délai en millisecondes avant l'apparition */
  delay?: number
  as?: 'div' | 'section' | 'li'
}

/** Fait apparaître son contenu en fondu + glissement lorsqu'il entre dans l'écran. */
export default function Reveal({ children, className, delay = 0, as: Tag = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [settled, setSettled] = useState(false)

  // Une fois l'apparition terminée, on retire le délai pour ne pas ralentir les effets de survol
  useEffect(() => {
    if (!visible || !delay) return
    const t = window.setTimeout(() => setSettled(true), delay + 900)
    return () => window.clearTimeout(t)
  }, [visible, delay])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-visible={visible}
      className={cn('gic-reveal', className)}
      style={delay && !settled ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
