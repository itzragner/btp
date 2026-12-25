import '@/lib/suppress-dev-errors'

import React from 'react'
import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import '../globals.css'
import Header from '@/components/marketing/Header'
import Footer from '@/components/marketing/Footer'
import CookieBanner from '@/components/marketing/CookieBanner'
import ChatWidget from '@/components/marketing/chatbot/ChatWidget'
import { CartProvider } from '@/lib/cart/CartContext'
import { getOrganization } from '@/lib/seo/organization'
import { getChatbotContent } from '@/lib/chatbot/getChatbotContent'
import { Toaster } from 'sonner'
import { CompanyProvider } from '@/lib/company-context'

const montserratHeading = Montserrat({
  variable: '--font-heading',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
})

const montserratBody = Montserrat({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

// Header/Footer lisent les Coordonnées de l'entreprise (Payload global "site-settings") via
// getOrganization() ci-dessous. Sans revalidate, Next.js pré-rend ce layout une fois pour toutes
// au build et le sert en statique indéfiniment : les modifications faites dans /admin après coup
// (email, réseaux sociaux, adresse...) n'apparaissaient donc jamais sur le site tant qu'un nouveau
// build n'était pas déclenché manuellement. Même valeur que page.tsx (accueil).
export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const { legalName, brandName } = await getOrganization()
  return {
    title: `${brandName} - Bâtiment Travaux Publics`,
    description: `${legalName} - Experts en rénovation intérieure, aménagements extérieurs, travaux publics et VRD.`,
  }
}

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [organization, chatbotContent] = await Promise.all([getOrganization(), getChatbotContent()])

  return (
    <html
      lang="fr"
      className={`${montserratHeading.variable} ${montserratBody.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-clip">
        <CompanyProvider
          value={{
            legalName: organization.legalName,
            brandName: organization.brandName,
            telephone: organization.telephone,
            email: organization.email,
            shopEnabled: organization.shopEnabled,
          }}
        >
        <CartProvider>
          <Header />
          <main className="grow overflow-x-clip">{children}</main>
          <Footer />
          <CookieBanner />
          <ChatWidget
            openingHours={organization.openingHoursRows}
            content={chatbotContent}
          />
          <Toaster position="top-right" richColors />
        </CartProvider>
        </CompanyProvider>
      </body>
    </html>
  )
}
