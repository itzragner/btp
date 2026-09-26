import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Award, UserCheck, ShieldCheck, HeartHandshake, CheckCircle2 } from 'lucide-react'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'À Propos de GIC - Notre Histoire et Engagements | GIC',
  description: 'Créée en 2019, Gestion Immobilière Consulting (GIC) accompagne les particuliers et professionnels dans la rénovation d\'intérieurs et aménagements extérieurs.',
}

export default function AProposPage() {
  const savoirFaire = [
    'Rénovation intérieure et extérieure',
    'Construction résidentielle',
    'Gros œuvre et finitions',
    'Plomberie et électricité',
    'Revêtements de sols et de murs',
    'Peinture et décoration',
    'Aménagements paysagers',
    'Aménagement des voies et des réseaux divers (VRD)',
    'Travaux publics et infrastructures',
    'Maintenance et réhabilitation de bâtiments',
  ]

  const engagements = [
    'Respecter les échéanciers fixés',
    'Assurer une exécution sans faille',
    'Respecter les normes de sécurité les plus rigoureuses',
    'Proposer des solutions techniques avancées et créatives',
    'Fournir un suivi individuel tout au long du projet',
  ]

  const references = [
    'Solidor architecture',
    'Colas',
    'Bouygues',
    'Eiffage',
    'Citeos',
    'Sanofi',
    'Disneyland Paris',
    'Groupe VYP',
    'Grand Paris Aménagement',
    'Mairie de Sucy-en-Brie',
    'Mairie de Chessy',
    'Lordstell',
    'Adesse La Forêt – Paroisse Yerres Montgeron',
    'Institution Congrégation des Sacrés-Cœurs de Montgeron',
    'Intermarché',
    'Transdev',
    'Realites',
    'Urbeva',
    'Urbatec',
  ]

  const values = [
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Exigence de Qualité",
      description: "Nous sélectionnons rigoureusement nos matériaux et veillons au respect strict des normes de mise en œuvre (NF, DTU)."
    },
    {
      icon: <UserCheck className="h-8 w-8 text-primary" />,
      title: "Interlocuteur Unique",
      description: "Un conducteur de travaux dédié suit votre chantier de l'établissement du devis jusqu'à la réception clé en main."
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Garantie Décennale",
      description: "Tous nos ouvrages sont couverts par une assurance responsabilité décennale française d'une compagnie de premier plan."
    },
    {
      icon: <HeartHandshake className="h-8 w-8 text-primary" />,
      title: "Transparence & Délais",
      description: "Nos devis sont détaillés poste par poste. Les plannings contractuels de travaux sont tenus et maîtrisés."
    }
  ]

  return (
    <div className="bg-background">
      {/* Intro */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <Breadcrumbs items={[{ label: 'À Propos' }]} />
          <span className="text-sm font-bold uppercase tracking-wider text-primary">Qui sommes-nous ?</span>
          <h1 className="text-4xl sm:text-5xl font-black text-secondary mt-2 mb-6">
            L'histoire de GIC BTP
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Fondée en <strong className="text-primary">2019</strong>, Gestion Immobilière Consulting (GIC) s'est développée autour d'une ambition simple : structurer une offre de services BTP globale, rigoureuse et de proximité. Nous réunissons sous une même enseigne les métiers du second œuvre d'intérieur et les travaux d'aménagements extérieurs / VRD.
          </p>
        </div>
      </section>

      {/* Savoir-faire */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-secondary text-center mb-4">Notre savoir-faire</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Notre équipe met son savoir-faire au service de tous types de projets, du bâtiment résidentiel aux infrastructures publiques.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {savoirFaire.map((item, idx) => (
              <div key={idx} className="flex items-start text-sm text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments & Values */}
      <section className="py-20 bg-slate-50 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-secondary">Nos Engagements Professionnels</h2>
            <p className="mt-4 text-base text-muted-foreground">
              Qu'il s'agisse de particuliers, de bureaux professionnels ou de marchés publics locaux, nous construisons une relation de confiance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
                <div className="mb-4 bg-primary/10 p-3 rounded-full">{val.icon}</div>
                <h3 className="text-lg font-bold text-secondary mb-2">{val.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-card border border-border rounded-xl p-8 max-w-3xl mx-auto">
            <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
              Chez GIC, nous nous engageons à
            </p>
            <ul className="space-y-3">
              {engagements.map((item, idx) => (
                <li key={idx} className="flex items-start text-sm text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Target Audiences */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-secondary text-center mb-12">Des solutions pour chaque profil</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-border rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-2">Particuliers</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Rénovations de salles de bains, cuisines, agrandissements d'espaces de vie ou pavage d'allées de garage. Nous valorisons votre patrimoine.
              </p>
            </div>
            <div className="border border-border rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-2">Professionnels</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Agencement de bureaux, isolation de locaux, parkings privatifs, allées d'accès carrossables et parkings en béton désactivé.
              </p>
            </div>
            <div className="border border-border rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-2">Collectivités</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Aménagements extérieurs de parcs locaux, voiries et réseaux divers (VRD), raccordement technique et pose de clôtures de sécurité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Références */}
      <section className="py-20 bg-slate-50 border-y border-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-secondary mb-4">Ils nous ont fait confiance</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
            Au fil des années, nous avons eu l'opportunité de collaborer avec des acteurs majeurs des secteurs public et privé — de la résidence particulière au chantier industriel, tertiaire, commercial, hospitalier ou public.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {references.map((name, idx) => (
              <span key={idx} className="text-sm font-semibold text-slate-600">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-[#3C3C3B] text-white text-center border-t border-[#345030]/40 mb-10 sm:mb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Travaillons ensemble sur votre projet</h2>
          <p className="mt-3 text-white/90 max-w-md text-sm sm:text-base">
            Nos estimateurs et chargés d&apos;affaires se déplacent en Île-de-France pour étudier la configuration de votre projet.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-6 sm:gap-8">
            <Link
              href="/devis"
              className={cn(buttonVariants({ size: 'lg' }), "font-semibold shadow-lg text-center hover:bg-[#719363]")}
            >
              Estimer mes travaux
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                "bg-white text-[#345030] border-2 border-slate-200 hover:border-[#719363] hover:bg-[#719363] hover:text-white text-center"
              )}
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
