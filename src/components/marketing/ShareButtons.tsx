'use client'

import { useState } from 'react'
import { Link2, Check } from 'lucide-react'
import { FacebookIcon, PinterestIcon } from '@/components/icons/SocialIcons'
import { SITE_URL } from '@/lib/seo/site-info'
import { toast } from 'sonner'

interface ShareButtonsProps {
  /** Chemin relatif de la page à partager, ex: /realisations/mon-projet */
  path: string
  title: string
  imageUrl?: string
}

export default function ShareButtons({ path, title, imageUrl }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)
  const fullUrl = `${SITE_URL}${path}`

  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`
  const pinterestShareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(fullUrl)}&description=${encodeURIComponent(title)}${imageUrl ? `&media=${encodeURIComponent(imageUrl)}` : ''}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl)
      setCopied(true)
      toast.success('Lien copié dans le presse-papiers !')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Impossible de copier le lien.')
    }
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Partager</span>
      <a
        href={facebookShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Partager sur Facebook"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
      >
        <FacebookIcon className="h-4 w-4" />
      </a>
      <a
        href={pinterestShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Partager sur Pinterest"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
      >
        <PinterestIcon className="h-4 w-4" />
      </a>
      <button
        type="button"
        onClick={handleCopyLink}
        aria-label="Copier le lien"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
      >
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
      </button>
    </div>
  )
}
