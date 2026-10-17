import React from 'react'
import { cn } from '@/lib/utils'
import { formatOratoricalText } from '@/lib/typography'

export interface SectionHeadingProps {
  eyebrow?: string
  title: string
  highlight?: string
  subtitle?: string
  align?: 'left' | 'center'
  variant?: 'light' | 'dark'
  className?: string
  subtitleClassName?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  variant = 'light',
  className,
  subtitleClassName,
}: SectionHeadingProps) {
  const isCenter = align === 'center'
  const isDark = variant === 'dark'

  const formattedTitle = formatOratoricalText(title)
  const formattedHighlight = highlight ? formatOratoricalText(highlight) : undefined
  const formattedSubtitle = subtitle ? formatOratoricalText(subtitle) : undefined

  return (
    <div
      className={cn(
        'w-full max-w-5xl mb-10 md:mb-14',
        isCenter && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] mb-3',
            isDark ? 'text-[#9cbf8c]' : 'text-[#719363]'
          )}
        >
          {!isCenter && <span className={cn('h-px w-6', isDark ? 'bg-[#9cbf8c]' : 'bg-[#719363]')} />}
          {eyebrow}
          {!isCenter && <span className="hidden" />}
        </p>
      )}

      <h2
        className={cn(
          'font-heading font-black uppercase text-2xl sm:text-3xl lg:text-4xl xl:text-[2.65rem] tracking-tight leading-[1.15]',
          isDark ? 'text-white' : 'text-[#3C3C3B]'
        )}
      >
        {formattedTitle}{' '}
        {formattedHighlight && (
          <span className={cn('inline-block', isDark ? 'text-[#9cbf8c]' : 'text-[#345030]')}>
            {formattedHighlight}
          </span>
        )}
      </h2>

      {formattedSubtitle && (
        <p
          className={cn(
            'mt-3.5 sm:mt-4 text-base sm:text-lg leading-relaxed font-normal text-pretty max-w-3xl',
            isCenter && 'mx-auto',
            isDark ? 'text-slate-300' : 'text-slate-600',
            subtitleClassName
          )}
        >
          {formattedSubtitle}
        </p>
      )}
    </div>
  )
}
