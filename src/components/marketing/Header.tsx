'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatPhoneDisplay } from '@/lib/seo/site-info'
import { useCart } from '@/lib/cart/CartContext'

interface HeaderProps {
  telephone: string
}

export default function Header({ telephone }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { itemCount } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Rénovation Intérieure', href: '/renovation-interieure' },
    { name: 'Aménagements Extérieurs', href: '/vrd-amenagements-exterieurs' },
    { name: 'Réalisations', href: '/realisations' },
    { name: 'Recrutement', href: '/recrutement' },
    { name: 'Boutique', href: '/boutique' },
    { name: 'À Propos', href: '/a-propos' },
    { name: 'Contact', href: '/contact' },
  ]

  const isActive = (path: string) => pathname === path

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 backdrop-blur-md border-b",
        scrolled
          ? "bg-background/60 border-border/50 shadow-md"
          : "bg-background/95 border-border shadow-none"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 md:h-24 items-center justify-between xl:justify-center gap-4 xl:gap-6 2xl:gap-8">
          {/* Logo - Switches between /logo.png (at top) and /logo_icone.png (on scroll) */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className={cn(
              "inline-flex items-center justify-center h-14 sm:h-18 md:h-20 group flex-shrink-0 transition-all duration-300",
              scrolled && "mr-4 sm:mr-6 xl:mr-8"
            )}
          >
            <img
              src={scrolled ? "/logo_icone.png" : "/logo.png"}
              alt="GIC CONSTRUCTIONS - BATIMENT TRAVAUX PUBLIC"
              className={cn(
                "w-auto object-contain transition-transform group-hover:scale-[1.03]",
                scrolled
                  ? "h-5 sm:h-6 md:h-7"
                  : "h-14 sm:h-18 md:h-20"
              )}
            />
          </Link>

          {/* Desktop Navigation & Actions with Responsive Uniform Gap */}
          <div className="hidden xl:flex items-center justify-center gap-3 xl:gap-5 2xl:gap-7 flex-shrink-0">
            <nav className="flex items-center justify-center gap-3 xl:gap-5 2xl:gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center whitespace-nowrap text-xs xl:text-sm font-medium transition-colors hover:text-primary ${
                    isActive(link.href) ? 'text-primary font-semibold' : 'text-muted-foreground'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <a
              href={`tel:${telephone}`}
              className="inline-flex items-center whitespace-nowrap text-xs xl:text-sm font-semibold text-foreground hover:text-primary transition-colors"
            >
              {formatPhoneDisplay(telephone)}
            </a>

            <Link
              href="/panier"
              className="relative inline-flex items-center justify-center text-secondary hover:text-primary transition-colors"
              aria-label={`Panier (${itemCount} article${itemCount > 1 ? 's' : ''})`}
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link
              href="/devis"
              className={cn(
                buttonVariants({ size: 'default' }),
                "inline-flex items-center justify-center whitespace-nowrap font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-xs xl:text-sm"
              )}
            >
              Demander un Devis
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="xl:hidden border-b border-border bg-background px-4 pt-2 pb-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-base font-medium py-2 transition-colors hover:text-primary ${
                  isActive(link.href) ? 'text-primary font-bold' : 'text-muted-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-border flex flex-col space-y-4">
            <a href={`tel:${telephone}`} className="text-base font-semibold text-secondary">
              {formatPhoneDisplay(telephone)}
            </a>
            <Link
              href="/panier"
              onClick={() => setIsOpen(false)}
              className="flex items-center text-base font-semibold text-secondary"
            >
              <ShoppingCart className="mr-2 h-5 w-5 text-primary" />
              Mon panier {itemCount > 0 ? `(${itemCount})` : ''}
            </Link>
            <Link
              href="/devis"
              onClick={() => setIsOpen(false)}
              className={cn(
                buttonVariants({ size: 'lg' }),
                "w-full font-bold text-center bg-[#345030] text-white hover:bg-[#719363] rounded-xl py-2.5"
              )}
            >
              Demander un Devis
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
