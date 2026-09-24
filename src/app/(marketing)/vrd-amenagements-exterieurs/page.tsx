import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import Breadcrumbs from '@/components/seo/Breadcrumbs'

export default function VrdAmenagementsExterieursPage() {
  const sections = [
    {
      title: "Terrassement, Gros Œuvre & Assainissement",
      description: "La préparation du sol est l'étape la plus critique de tout aménagement extérieur. Nos équipes disposent du matériel lourd et de l'expertise technique nécessaires pour garantir des assises stables.",
      items: [
        "Terrassement de piscine, de fondation et de plateforme de maison",
        "Tranchées techniques et raccordement aux réseaux (eau, électricité, telecom)",
        "Gestion des eaux pluviales et pose de cuves de récupération",
        "Décaissement de sol et reprofilage de terrain"
      ]
    },
    {
      title: "Pavage, Dallage & Création d'Allées",
      description: "Pour vos voies d'accès carrossables ou piétonnes, nous vous conseillons des revêtements robustes qui s'intègrent harmonieusement avec votre environnement.",
      items: [
        "Pavage traditionnel en pierre naturelle ou pavés béton autobloquants",
        "Création d'allées en béton désactivé ou béton imprimé moderne",
        "Création d'allées de garage drainantes (nid d'abeilles / graviers stabilisés)",
        "Pose de bordures de délimitation de voirie"
      ]
    },
    {
      title: "Conception de Terrasses & Clôtures",
      description: "Prolongez votre espace de vie à l'extérieur. Nous réalisons sur-mesure vos terrasses et sécurisons vos extérieurs.",
      items: [
        "Terrasses en bois naturel autoclave ou bois exotique de haute durabilité",
        "Terrasses en lames de composite haut de gamme résistantes aux UV",
        "Terrasses en dalles grès cérame sur plots autonivelants",
        "Pose de clôtures rigides avec plaques de soubassement béton et occultants"
      ]
    }
  ]

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'VRD & Aménagements Extérieurs' }]} />
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">Pôle d'activité 2</span>
          <h1 className="text-4xl sm:text-5xl font-black text-secondary mt-2 mb-6">
            VRD & Aménagements Extérieurs
          </h1>
          <p className="text-lg text-muted-foreground">
            Du gros œuvre de terrassement aux finitions paysagères et pavées, GIC est votre partenaire unique pour structurer, embellir et valoriser les abords de votre propriété ou bâtiment.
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
                    href="/devis?pole=vrd"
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
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">Un projet d&apos;aménagement extérieur ?</h2>
          <p className="text-white/90 max-w-xl mb-8">
            Qu&apos;il s&apos;agisse d&apos;un aménagement résidentiel ou de travaux de voirie pour une collectivité, nous adaptons nos méthodes et nos matériels à la topographie de votre terrain.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
            <Link
              href="/devis?pole=vrd"
              className={cn(buttonVariants({ size: 'lg' }), "font-semibold text-center flex items-center justify-center hover:bg-[#719363]")}
            >
              <span>Demander un devis extérieur / VRD</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/realisations?pole=vrd"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                "bg-white text-[#345030] border-2 border-slate-200 hover:border-[#719363] hover:bg-[#719363] hover:text-white text-center"
              )}
            >
              Voir nos chantiers VRD
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
