'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ShoppingCart, Phone } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatPhoneDisplay } from '@/lib/seo/site-info'
import { useCart } from '@/lib/cart/CartContext'
import { useCompany } from '@/lib/company-context'

export default function Header() {
  const { telephone, shopEnabled } = useCompany()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { itemCount } = useCart()

  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const navLinks = [
    { name: 'Rénovation Intérieure', href: '/renovation-interieure' },
    { name: 'Aménagements Extérieurs', href: '/vrd-amenagements-exterieurs' },
    { name: 'Réalisations', href: '/realisations' },
    { name: 'Recrutement', href: '/recrutement' },
    ...(shopEnabled ? [{ name: 'Boutique', href: '/boutique' }] : []),
    { name: 'À Propos', href: '/a-propos' },
  ]

  const isActive = (path: string) => pathname === path

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Only pages with a dark hero banner start with a transparent header & white text before scrolling
  const darkHeroRoutes = [
    '/',
    '/renovation-interieure',
    '/vrd-amenagements-exterieurs',
    '/realisations',
    '/recrutement',
    '/boutique',
    '/a-propos',
    '/contact',
    '/devis',
    '/politique-de-confidentialite',
    '/mentions-legales',
  ]
  const hasDarkHero = darkHeroRoutes.includes(pathname) || pathname.startsWith('/realisations/')

  const isTransparent = hasDarkHero && !scrolled

  return (
    <>
      <header
        className={cn(
          'w-full transition-all duration-300 z-50 fixed top-0 left-0 right-0',
          isTransparent
            ? 'bg-transparent border-b border-white/10 text-white shadow-none'
            : 'bg-background/95 backdrop-blur-md border-b border-border/80 text-[#3C3C3B] shadow-sm'
        )}
      >
        {/* 2xl : conteneur un peu plus large, sinon la nav (liens + téléphone + panier + devis) déborde */}
        <div className="mx-auto max-w-7xl 2xl:max-w-[88rem] px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 md:h-24 items-center justify-start gap-2 xl:gap-4">
            {/* Logo */}
            <Link
              href="/"
              onClick={handleLogoClick}
              className="flex h-full items-center shrink-0 transition-transform hover:scale-[1.02] focus:outline-none"
            >
              <img
                src={isTransparent ? '/logo-negative.png' : '/logo.png'}
                alt="GIC CONSTRUCTIONS - BATIMENT TRAVAUX PUBLICS"
                className="h-12 sm:h-14 md:h-16 2xl:h-20 w-auto object-contain transition-all"
              />
            </Link>

            {/* Shifted Left Desktop Navigation (Nav links + Phone + Cart + Devis Button) */}
            <nav className="hidden xl:flex h-full items-center justify-start gap-1.5 xl:gap-2.5 2xl:gap-4 ml-2 xl:ml-4 2xl:ml-6 shrink-0">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative flex h-full items-center text-[11px] xl:text-xs 2xl:text-sm font-semibold transition-colors duration-200 group whitespace-nowrap shrink-0 px-0.5',
                      isTransparent
                        ? active
                          ? 'text-white font-bold'
                          : 'text-white/80 hover:text-white'
                        : active
                          ? 'text-[#345030] font-bold'
                          : 'text-slate-700 hover:text-[#345030]'
                    )}
                  >
                    <span>{link.name}</span>
                    {/* Active line indicator */}
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 right-0 h-[3px] bg-[#719363] rounded-t-full transition-all duration-300',
                        active
                          ? 'opacity-100 scale-x-100'
                          : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-75'
                      )}
                    />
                  </Link>
                )
              })}

              <div className="h-5 w-px bg-current opacity-20 shrink-0 mx-0.5" />

              {telephone && (
                <a
                  href={`tel:${telephone}`}
                  className={cn(
                    'inline-flex items-center gap-1.5 text-xs 2xl:text-sm font-bold transition-colors whitespace-nowrap shrink-0',
                    isTransparent
                      ? 'text-white hover:text-[#9cbf8c]'
                      : 'text-[#3C3C3B] hover:text-[#345030]'
                  )}
                >
                  <Phone className="h-4 w-4 text-[#719363] shrink-0" />
                  <span className="whitespace-nowrap">{formatPhoneDisplay(telephone)}</span>
                </a>
              )}

              {shopEnabled && (
                <Link
                  href="/panier"
                  className={cn(
                    'relative inline-flex items-center justify-center p-2 transition-colors rounded-xl',
                    isTransparent
                      ? isActive('/panier')
                        ? 'text-white bg-white/20'
                        : 'text-white hover:bg-white/10'
                      : isActive('/panier')
                        ? 'text-[#345030] bg-[#345030]/10 font-bold'
                        : 'text-slate-700 hover:bg-slate-100'
                  )}
                  aria-label={`Panier (${itemCount} article${itemCount > 1 ? 's' : ''})`}
                >
                  <ShoppingCart className="h-5 w-5" />
                  {itemCount > 0 && (
                    <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#345030] px-1 text-[10px] font-bold text-white shadow">
                      {itemCount}
                    </span>
                  )}
                </Link>
              )}

              <Link
                href="/devis"
                className={cn(
                  buttonVariants({ size: 'default' }),
                  'inline-flex items-center justify-center font-bold transition-all duration-300 bg-[#345030] text-white hover:bg-[#719363] rounded-xl px-3.5 xl:px-4 2xl:px-5 py-2.5 shadow-md hover:shadow-lg text-xs 2xl:text-sm whitespace-nowrap shrink-0'
                )}
              >
                Demander un Devis
              </Link>
            </nav>

            {/* Mobile Menu Trigger Button */}
            <div className="xl:hidden flex h-full items-center gap-3 ml-auto">
              {shopEnabled && (
                <Link
                  href="/panier"
                  className={cn(
                    'relative p-2 rounded-lg transition-colors',
                    isTransparent
                      ? isActive('/panier')
                        ? 'text-white bg-white/20'
                        : 'text-white'
                      : isActive('/panier')
                        ? 'text-[#345030] bg-[#345030]/10 font-bold'
                        : 'text-[#3C3C3B]'
                  )}
                  aria-label="Panier"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {itemCount > 0 && (
                    <span className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#345030] text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              )}

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className={cn(
                  'inline-flex items-center justify-center rounded-xl p-2.5 transition-colors focus:outline-none',
                  isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-[#3C3C3B] hover:bg-slate-100'
                )}
                aria-label="Ouvrir le menu principal"
              >
                <Menu className="h-7 w-7" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Fullscreen Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-[#1c2419] text-white flex flex-col justify-between p-6 sm:p-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <Link href="/" onClick={() => setIsOpen(false)}>
              <img
                src="/logo-negative.png"
                alt="GIC CONSTRUCTIONS"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-xl p-2 text-white/80 hover:bg-white/10 hover:text-white focus:outline-none"
              aria-label="Fermer le menu"
            >
              <X className="h-8 w-8" />
            </button>
          </div>

          <div className="my-auto py-8 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#9cbf8c] mb-2">
              Navigation principale
            </p>
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'block text-2xl sm:text-3xl font-heading font-bold transition-all py-1',
                    active ? 'text-[#9cbf8c] pl-3 border-l-4 border-[#9cbf8c]' : 'text-white/85 hover:text-white hover:pl-2'
                  )}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>

          <div className="border-t border-white/10 pt-6 space-y-4">
            {telephone && (
              <a
                href={`tel:${telephone}`}
                className="flex items-center gap-3 text-lg font-bold text-white hover:text-[#9cbf8c]"
              >
                <Phone className="h-5 w-5 text-[#9cbf8c]" />
                {formatPhoneDisplay(telephone)}
              </a>
            )}

            <Link
              href="/devis"
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center font-bold text-center bg-[#719363] hover:bg-[#345030] text-white rounded-xl py-4 text-base shadow-lg transition-all"
            >
              Demander un devis gratuit
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
