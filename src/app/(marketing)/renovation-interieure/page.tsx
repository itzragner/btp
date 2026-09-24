import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import Breadcrumbs from '@/components/seo/Breadcrumbs'

export default function RenovationInterieurePage() {
  const sections = [
    {
      title: "Second Œuvre & Aménagement d'Intérieur",
      description: "Nous optimisons vos espaces intérieurs pour maximiser le confort et la fonctionnalité, que ce soit pour votre logement ou vos locaux professionnels.",
      items: [
        "Création et modification de cloisons sèches (Placo)",
        "Pose de faux plafonds suspendus",
        "Aménagement de combles et réagencement complet",
        "Travaux d'électricité et d'éclairage LED intégrés"
      ]
    },
    {
      title: "Isolation Thermique & Acoustique",
      description: "Réduisez vos factures d'énergie et améliorez votre confort au quotidien grâce à nos solutions d'isolation performantes certifiées RGE {{À VALIDER CLIENT}}.",
      items: [
        "Isolation des combles perdus ou aménageables",
        "Isolation thermique des murs intérieurs (ITI)",
        "Isolation phonique et cloisons acoustiques",
        "Remplacement de menuiseries extérieures pour double vitrage"
      ]
    },
    {
      title: "Peinture & Revêtements de Sols et Murs",
      description: "Nos peintres et carreleurs apportent le soin du détail et la finition de haut standing indispensables à la valorisation de votre bien.",
      items: [
        "Préparation méticuleuse des supports (ratissage, enduits)",
        "Mise en peinture mate, satinée ou laquée",
        "Pose de parquets (massifs, contrecollés, stratifiés)",
        "Pose de carrelages grand format, faïences et crédences"
      ]
    }
  ]

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Rénovation Intérieure' }]} />
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">Pôle d'activité 1</span>
          <h1 className="text-4xl sm:text-5xl font-black text-secondary mt-2 mb-6">
            Rénovation Intérieure
          </h1>
          <p className="text-lg text-muted-foreground">
            Spécialiste de la rénovation de second œuvre, GIC façonne vos espaces intérieurs selon vos envies. Nous garantissons des finitions soignées, des délais respectés et des conseils avisés.
          </p>
        </div>

        {/* Core Services Sections */}
        <div className="space-y-16 lg:space-y-24">
          {sections.map((section, idx) => (
            <div key={idx} className="flex flex-col lg:flex-row items-start lg:gap-16 pb-12 border-b border-border last:border-0 last:pb-0">
              <div className="lg:w-1/2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-secondary mb-4">
                  {section.title}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {section.description}
                </p>
                <div className="mt-8">
                  <Link
                    href="/devis?pole=renovation"
                    className={cn(buttonVariants({ size: 'lg' }), "font-semibold shadow-sm text-center")}
                  >
                    Estimer ce projet
                  </Link>
                </div>
              </div>
              <div className="lg:w-1/2 mt-8 lg:mt-0 bg-slate-50 border border-border rounded-xl p-6 sm:p-8 w-full">
                <h3 className="text-base font-bold text-secondary mb-4 uppercase tracking-wider">Prestations associées :</h3>
                <ul className="space-y-3">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start text-sm text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Reassurance block */}
        <div className="mt-20 bg-[#345030] text-white rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">Besoin d&apos;un accompagnement personnalisé ?</h2>
          <p className="text-white/90 max-w-xl mb-8">
            Qu&apos;il s&apos;agisse de la rénovation complète d&apos;un appartement ou de la réfection d&apos;une seule pièce, nous vous proposons un interlocuteur unique pour coordonner tous vos corps d&apos;état.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
            <Link
              href="/devis?pole=renovation"
              className={cn(buttonVariants({ size: 'lg' }), "font-semibold text-center flex items-center justify-center hover:bg-[#719363]")}
            >
              <span>Demander un devis rénovation</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/realisations?pole=renovation"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                "bg-white text-[#345030] border-2 border-slate-200 hover:border-[#719363] hover:bg-[#719363] hover:text-white text-center"
              )}
            >
              Voir nos rénovations
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
