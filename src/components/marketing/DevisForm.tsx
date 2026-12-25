'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { quoteFormSchema, type QuoteFormData } from '@/lib/validation/devis'
import { submitLeadAction } from '@/app/actions/leads'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { ShieldAlert, CheckCircle2 } from 'lucide-react'
import { useCompany } from '@/lib/company-context'
import { formatPhoneDisplay } from '@/lib/seo/site-info'

interface DevisFormProps {
  defaultPole?: 'renovation' | 'vrd'
}

export default function DevisForm({ defaultPole }: DevisFormProps) {
  const { legalName, telephone } = useCompany()
  const [isPending, setIsPending] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema) as any,
    defaultValues: {
      projectType: defaultPole || 'renovation',
      clientType: 'particulier',
      desiredDeadline: 'medium',
      gdprConsent: false,
      faxNumber: '',
    },
  })

  // Watch select fields since shadcn select does not use standard HTML select
  const projectType = watch('projectType')
  const clientType = watch('clientType')
  const desiredDeadline = watch('desiredDeadline')
  const gdprConsent = watch('gdprConsent')

  const onSubmit = async (data: QuoteFormData) => {
    setIsPending(true)
    try {
      const response = await submitLeadAction(data)
      if (response.success) {
        setIsSuccess(true)
        toast.success('Demande de devis envoyée avec succès !')
        reset()
      } else {
        toast.error(response.error || 'Une erreur est survenue.')
      }
    } catch (error) {
      toast.error('Erreur réseau. Veuillez réessayer.')
    } finally {
      setIsPending(false)
    }
  }

  if (isSuccess) {
    return (
      <Card className="max-w-2xl mx-auto border-primary/20 shadow-md">
        <CardContent className="pt-10 pb-10 text-center flex flex-col items-center">
          <div className="bg-primary/10 p-4 rounded-full mb-6">
            <CheckCircle2 className="h-16 w-16 text-primary animate-bounce" />
          </div>
          <CardTitle className="text-2xl font-bold text-secondary mb-3">Demande enregistrée !</CardTitle>
          <p className="text-muted-foreground max-w-md mx-auto mb-8 text-base">
            Votre demande de devis a bien été transmise à notre service technique. Un email de confirmation vient de vous être envoyé. Notre équipe commerciale vous recontactera sous 48 heures ouvrées.
          </p>
          <Button onClick={() => setIsSuccess(false)} variant="outline">
            Faire une autre demande
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-black text-secondary">Décrivez votre projet</CardTitle>
        <CardDescription>
          Remplissez le formulaire ci-dessous. Les champs marqués d'une étoile (*) sont obligatoires.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Honeypot field (invisible to users) */}
          <div className="absolute top-0 left-0 w-0 h-0 overflow-hidden opacity-0 -z-50 pointer-events-none">
            <label htmlFor="faxNumber">N'écrivez rien ici</label>
            <input
              id="faxNumber"
              type="text"
              tabIndex={-1}
              {...register('faxNumber')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Type de projet */}
            <div className="space-y-2">
              <Label>Type de projet *</Label>
              <Select
                value={projectType}
                onValueChange={(val: any) => { if (val) setValue('projectType', val, { shouldValidate: true }) }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Type de projet" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="renovation">Rénovation d'intérieur</SelectItem>
                  <SelectItem value="vrd">VRD & Aménagements Extérieurs</SelectItem>
                </SelectContent>
              </Select>
              {errors.projectType && (
                <p className="text-xs text-destructive mt-1">{errors.projectType.message}</p>
              )}
            </div>

            {/* Type de client */}
            <div className="space-y-2">
              <Label>Vous êtes un *</Label>
              <Select
                value={clientType}
                onValueChange={(val: any) => { if (val) setValue('clientType', val, { shouldValidate: true }) }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Type de client" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="particulier">Particulier</SelectItem>
                  <SelectItem value="professionnel">Professionnel</SelectItem>
                  <SelectItem value="collectivite">Collectivité / Acteur public</SelectItem>
                </SelectContent>
              </Select>
              {errors.clientType && (
                <p className="text-xs text-destructive mt-1">{errors.clientType.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Localisation */}
            <div className="space-y-2">
              <Label htmlFor="location">Localisation (Ville ou Code Postal) *</Label>
              <Input
                id="location"
                placeholder="Ex: 92190 Meudon"
                {...register('location')}
              />
              {errors.location && (
                <p className="text-xs text-destructive mt-1">{errors.location.message}</p>
              )}
            </div>

            {/* Délai souhaité */}
            <div className="space-y-2">
              <Label>Délai souhaité de début de chantier *</Label>
              <Select
                value={desiredDeadline}
                onValueChange={(val: any) => { if (val) setValue('desiredDeadline', val, { shouldValidate: true }) }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner le délai" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgent">Urgent (Moins d'un mois)</SelectItem>
                  <SelectItem value="medium">Moyen (1 à 3 mois)</SelectItem>
                  <SelectItem value="long">Long (Plus de 3 mois)</SelectItem>
                </SelectContent>
              </Select>
              {errors.desiredDeadline && (
                <p className="text-xs text-destructive mt-1">{errors.desiredDeadline.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Surface approximative */}
            <div className="space-y-2">
              <Label htmlFor="approximateSurface">Surface approximative (en m² - optionnel)</Label>
              <Input
                id="approximateSurface"
                type="number"
                placeholder="Ex: 65"
                {...register('approximateSurface')}
              />
              {errors.approximateSurface && (
                <p className="text-xs text-destructive mt-1">{errors.approximateSurface.message}</p>
              )}
            </div>

            {/* Nom Complet */}
            <div className="space-y-2">
              <Label htmlFor="name">Nom et Prénom *</Label>
              <Input
                id="name"
                placeholder="Ex: Jean Dupont"
                {...register('name')}
              />
              {errors.name && (
                <p className="text-xs text-destructive mt-1">{errors.name.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Adresse email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="jean.dupont@exemple.com"
                {...register('email')}
              />
              {errors.email && (
                <p className="text-xs text-destructive mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Téléphone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Numéro de téléphone *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Ex: 06 12 34 56 78"
                {...register('phone')}
              />
              {errors.phone && (
                <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description détaillée de votre projet *</Label>
            <Textarea
              id="description"
              placeholder="Décrivez les travaux à réaliser (ex: dépose de cloisons, rénovation complète de salle de bains, pose de carrelage, terrassement de terrain...)"
              className="min-h-[120px]"
              {...register('description')}
            />
            {errors.description && (
              <p className="text-xs text-destructive mt-1">{errors.description.message}</p>
            )}
          </div>

          {/* RGPD Consent */}
          <div className="flex items-start space-x-3 pt-2">
            <Checkbox
              id="gdprConsent"
              checked={gdprConsent}
              onCheckedChange={(checked: boolean) => setValue('gdprConsent', checked, { shouldValidate: true })}
            />
            <div className="grid gap-1.5 leading-none">
              <Label
                htmlFor="gdprConsent"
                className="text-xs text-muted-foreground font-normal leading-normal cursor-pointer"
              >
                En cochant cette case, j'accepte que {legalName} traite mes coordonnées dans le but strict d'établir mon devis commercial. Mes données ne seront jamais transmises à des tiers.
              </Label>
              {errors.gdprConsent && (
                <p className="text-xs text-destructive">{errors.gdprConsent.message}</p>
              )}
            </div>
          </div>

          {/* Submit button */}
          <Button
            type="submit"
            className="w-full font-semibold size-lg text-base shadow-sm mt-4 transition-all duration-300"
            disabled={isPending}
          >
            {isPending ? 'Enregistrement en cours...' : 'Envoyer ma demande de devis'}
          </Button>

          {telephone && (
            <p className="text-center text-xs text-muted-foreground mt-4">
              Pour toute assistance ou question technique, vous pouvez nous appeler directement au <a href={`tel:${telephone}`} className="underline font-bold text-secondary hover:text-primary">{formatPhoneDisplay(telephone)}</a>.
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
