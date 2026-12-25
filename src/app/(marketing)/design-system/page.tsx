import { buttonVariants } from '@/components/ui/button'
import GicLogo from '@/components/ui/GicLogo'
import { cn } from '@/lib/utils'

export const metadata = {
  title: 'Visual Validation - Design System 2026 | GIC Constructions',
  description: 'Page de validation visuelle pour la charte graphique 2026, typographie Montserrat et déclinaisons de logo.',
}

export default function DesignSystemPage() {
  const brandColors = [
    { name: 'Vert Construction (Principal)', token: 'var(--brand-vert-fonce)', hex: '#345030', text: 'text-white', bg: 'bg-[#345030]', role: 'Couleur primaire de marque, boutons CTA principaux, logo letter G' },
    { name: 'Vert Sauge (Secondaire)', token: 'var(--brand-vert-clair)', hex: '#719363', text: 'text-white', bg: 'bg-[#719363]', role: 'Couleur secondaire, accents, badges, logo letters I & C' },
    { name: 'Anthracite (Texte)', token: 'var(--brand-charcoal)', hex: '#3C3C3B', text: 'text-white', bg: 'bg-[#3C3C3B]', role: 'Texte principal, sous-titres, baselines officielles' },
    { name: 'Paper (Fond Clair)', token: 'var(--brand-paper)', hex: '#F8F9F7', text: 'text-[#3C3C3B]', bg: 'bg-[#F8F9F7]', role: 'Arrière-plan principal de l\'application' },
    { name: 'Surface (Blanc pur)', token: 'var(--brand-surface)', hex: '#FFFFFF', text: 'text-[#3C3C3B]', bg: 'bg-[#FFFFFF]', role: 'Cartes, conteneurs et boîtes de dialogue' },
    { name: 'Accent Sauge Soft', token: 'var(--brand-sage-soft)', hex: '#EEF4ED', text: 'text-[#345030]', bg: 'bg-[#EEF4ED]', role: 'Fonds légers de badges et surbrillances' },
  ]

  const typoScale = [
    { label: 'Display (Montserrat Bold)', class: 'text-display', sample: 'GIC CONSTRUCTIONS' },
    { label: 'H1 (Montserrat Bold)', class: 'text-h1', sample: 'Rénovation & Travaux Publics' },
    { label: 'H2 (Montserrat SemiBold)', class: 'text-h2', sample: 'Nos Domaines d\'Expertise BTP' },
    { label: 'H3 (Montserrat SemiBold)', class: 'text-h3', sample: 'Aménagements Paysagers & VRD' },
    { label: 'Body (Montserrat Regular)', class: 'text-body', sample: 'Pour la typographie d\'accompagnement, la police Montserrat assure une lecture claire et une parfaite cohérence visuelle sur tous les supports.' },
    { label: 'Caption (Montserrat Caption)', class: 'text-caption', sample: 'BATIMENT TRAVAUX PUBLICS — Charte Graphique 2026' },
  ]

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="border-b border-border pb-8 mb-12">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">Spécification Technique</span>
          <h1 className="text-display mt-2 mb-4">GIC Design System 2026</h1>
          <p className="text-body text-slate-700 max-w-3xl">
            Validation visuelle de la nouvelle charte graphique 2026 : palette sémantique (#345030, #719363, #3C3C3B), déclinaisons officielles du logotype et échelle typographique Montserrat.
          </p>
        </div>

        {/* 1. Declinaisons de Logotype */}
        <section className="mb-16">
          <h2 className="text-h2 text-primary mb-6 pb-2 border-b border-border">1. Logotype Officiel & Variations (Charte 2026)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-xl p-8 shadow-sm flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">1. Variation Verticale (Par défaut)</span>
              <GicLogo variant="vertical" className="h-28" />
            </div>

            <div className="bg-card border border-border rounded-xl p-8 shadow-sm flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">2. Variation Horizontale</span>
              <GicLogo variant="horizontal" className="h-14 text-[20px]" />
            </div>

            <div className="bg-[#233522] border border-border rounded-xl p-8 shadow-sm flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold text-emerald-300/80 uppercase tracking-widest mb-6">3. Version Négative (Fond Sombre)</span>
              <GicLogo variant="horizontal" negative className="h-14 text-[20px]" />
            </div>
          </div>
        </section>

        {/* 2. Palette */}
        <section className="mb-16">
          <h2 className="text-h2 text-primary mb-6 pb-2 border-b border-border">2. Univers Colorimétrique (#345030, #719363, #3C3C3B)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandColors.map((color, idx) => (
              <div key={idx} className="bg-card border border-border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between h-48">
                <div className={cn("h-24 w-full flex items-end p-3", color.bg)}>
                  <span className={cn("text-xs font-bold font-mono px-2 py-0.5 bg-black/20 rounded-md backdrop-blur-xs", color.text)}>
                    {color.hex}
                  </span>
                </div>
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#3C3C3B]">{color.name}</h3>
                    <p className="text-[10px] text-muted-foreground font-mono mt-0.5">{color.token}</p>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-2 line-clamp-2 leading-tight">
                    {color.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Typographie */}
        <section className="mb-16">
          <h2 className="text-h2 text-primary mb-6 pb-2 border-b border-border">3. Échelle Typographique (Montserrat)</h2>
          <div className="space-y-8 bg-card border border-border rounded-xl p-8 shadow-sm">
            {typoScale.map((t, idx) => (
              <div key={idx} className="border-b border-border pb-6 last:border-0 last:pb-0">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block mb-2">{t.label} ({t.class})</span>
                <p className={t.class}>{t.sample}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Boutons */}
        <section className="mb-16">
          <h2 className="text-h2 text-primary mb-6 pb-2 border-b border-border">4. Boutons & Actions de Marque</h2>
          <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Primary */}
              <div className="space-y-4">
                <h3 className="text-h3 text-primary">Vert Construction (#345030)</h3>
                <p className="text-caption text-muted-foreground">Action principale et boutons de validation.</p>
                <div className="flex flex-col gap-3">
                  <button className={cn(buttonVariants({ variant: 'default' }), "w-full")}>
                    Demander un Devis
                  </button>
                </div>
              </div>

              {/* Secondary */}
              <div className="space-y-4">
                <h3 className="text-h3 text-secondary">Vert Sauge (#719363)</h3>
                <p className="text-caption text-muted-foreground">Actions secondaires et filtres.</p>
                <div className="flex flex-col gap-3">
                  <button className={cn(buttonVariants({ variant: 'secondary' }), "w-full")}>
                    Voir nos Réalisations
                  </button>
                </div>
              </div>

              {/* Outline */}
              <div className="space-y-4">
                <h3 className="text-h3 text-foreground">Contour Unifié</h3>
                <p className="text-caption text-muted-foreground">Utilisé pour la navigation complémentaire.</p>
                <div className="flex flex-col gap-3">
                  <button className={cn(buttonVariants({ variant: 'outline' }), "w-full")}>
                    Contactez-nous
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
