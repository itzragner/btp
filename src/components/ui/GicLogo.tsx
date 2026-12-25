import React from 'react'

export interface GicLogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  variant?: 'vertical' | 'horizontal' | 'brandmark'
  negative?: boolean
  className?: string
}

/**
 * Logotype officiel GIC BTP - Charte Graphique 2026
 * Utilise l'image vectorielle/PNG exacte du logotype vertical fourni par la marque.
 */
export function GicIcon({
  negative = false,
  className = 'h-10 w-auto',
  ...props
}: {
  negative?: boolean
  className?: string
} & React.SVGProps<SVGSVGElement>) {
  const gColor = negative ? '#FFFFFF' : '#345030'
  const iColor = negative ? 'rgba(255, 255, 255, 0.85)' : '#719363'
  const cColor = negative ? 'rgba(255, 255, 255, 0.85)' : '#719363'

  return (
    <svg
      viewBox="0 0 200 135"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Letter 'G' */}
      <path
        d="M 10 70 L 68 35 L 68 135 L 10 135 Z"
        fill={gColor}
      />
      <path
        d="M 32 75 L 68 53 L 68 83 L 50 83 L 50 96 L 68 96 L 68 116 L 32 116 Z"
        fill={negative ? '#1A2A19' : '#FFFFFF'}
      />

      {/* Letter 'I' */}
      <path
        d="M 77 28 L 105 18 L 105 135 L 77 135 Z"
        fill={iColor}
      />

      {/* Letter 'C' */}
      <path
        d="M 114 25 L 190 52 L 190 135 L 114 135 Z"
        fill={cColor}
      />
      <path
        d="M 134 56 L 190 76 L 190 106 L 134 106 Z"
        fill={negative ? '#1A2A19' : '#FFFFFF'}
      />
    </svg>
  )
}

export default function GicLogo({
  variant = 'vertical',
  negative = false,
  className = 'h-14 w-auto object-contain',
  alt = 'GIC CONSTRUCTIONS - BATIMENT TRAVAUX PUBLICS',
  ...props
}: GicLogoProps) {
  if (variant === 'brandmark') {
    return <GicIcon negative={negative} className={className} />
  }

  const src = negative ? '/logo-negative.png' : variant === 'horizontal' ? '/logo-horizontal.png' : '/logo.png'

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      {...props}
    />
  )
}
