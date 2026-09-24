import DevisForm from '@/components/marketing/DevisForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Demande de Devis Gratuit - Travaux & Rénovation | GIC',
  description: 'Estimez le coût de vos travaux de rénovation intérieure ou d\'aménagements extérieurs / VRD en Île-de-France. Devis gratuit sous 48h ouvrées.',
}

interface PageProps {
  searchParams: Promise<{
    pole?: string
    ref?: string
  }>
}

export default async function DevisPage({ searchParams }: PageProps) {
  const { pole } = await searchParams

  const defaultPole = pole === 'vrd' ? 'vrd' : 'renovation'

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">Estimation Gratuite</span>
          <h1 className="text-4xl sm:text-5xl font-black text-secondary mt-2 mb-4">
            Demander un Devis
          </h1>
          <p className="text-lg text-muted-foreground">
            Décrivez-nous votre projet de second œuvre ou d'aménagement de terrain. Nos équipes étudient votre demande et vous répondent sous 48 heures ouvrées.
          </p>
        </div>

        <DevisForm defaultPole={defaultPole as 'renovation' | 'vrd'} />
      </div>
    </div>
  )
}
