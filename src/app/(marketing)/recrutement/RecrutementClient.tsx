'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Building2,
  UserCheck,
  Briefcase,
  Users,
  Send,
  CheckCircle2,
  HardHat,
  ShieldCheck,
  Clock,
  Sparkles,
  Upload,
  ChevronRight,
  FileText,
  BadgeCheck,
  ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { submitCompanyRequestAction, submitJobApplicationAction } from '@/app/actions/recruitment'
import {
  companyRequestSchema,
  jobApplicationSchema,
  type CompanyRequestFormData,
  type JobApplicationFormData,
} from '@/lib/validation/recrutement'

export interface JobOffer {
  id: string
  title: string
  contract: string
  location: string
  experience: string
  trade: string
  description: string
  requirements: string[]
}

export default function RecrutementClient({ jobOffers }: { jobOffers: JobOffer[] }) {
  const [activeTab, setActiveTab] = useState<'societes' | 'personnel'>('societes')
  const [companySubmitted, setCompanySubmitted] = useState(false)
  const [candidateSubmitted, setCandidateSubmitted] = useState(false)
  const [companyPending, setCompanyPending] = useState(false)
  const [candidatePending, setCandidatePending] = useState(false)

  // Fichier CV séparé du formulaire react-hook-form : ce n'est pas un champ du schéma Zod (il
  // part dans un FormData à part pour la Server Action), et les <input type="file"> ne sont de
  // toute façon pas des composants contrôlables par value/onChange classiques.
  const [resumeFileName, setResumeFileName] = useState('')
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [fileInputKey, setFileInputKey] = useState(0)

  const {
    register: registerCompany,
    handleSubmit: handleCompanySubmit,
    setValue: setCompanyValue,
    watch: watchCompany,
    formState: { errors: companyErrors },
    reset: resetCompanyForm,
  } = useForm<CompanyRequestFormData>({
    resolver: zodResolver(companyRequestSchema) as any,
    defaultValues: {
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      needType: 'Renfort d\'équipe VRD',
      headcount: '2 à 5 personnes',
      message: '',
      gdprConsent: false,
      faxNumber: '',
    },
  })
  const companyGdprConsent = watchCompany('gdprConsent')

  const {
    register: registerCandidate,
    handleSubmit: handleCandidateSubmit,
    setValue: setCandidateValue,
    watch: watchCandidate,
    formState: { errors: candidateErrors },
    reset: resetCandidateForm,
  } = useForm<JobApplicationFormData>({
    resolver: zodResolver(jobApplicationSchema) as any,
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      jobTarget: 'spontanee',
      experienceYears: '3 à 5 ans',
      message: '',
      gdprConsent: false,
      faxNumber: '',
    },
  })
  const candidateGdprConsent = watchCandidate('gdprConsent')

  const onCompanySubmit = async (data: CompanyRequestFormData) => {
    setCompanyPending(true)
    try {
      const response = await submitCompanyRequestAction(data)
      if (response.success) {
        setCompanySubmitted(true)
        resetCompanyForm()
      } else {
        toast.error(response.error || 'Une erreur est survenue.')
      }
    } catch {
      toast.error('Erreur réseau. Veuillez réessayer.')
    } finally {
      setCompanyPending(false)
    }
  }

  const onCandidateSubmit = async (data: JobApplicationFormData) => {
    setCandidatePending(true)
    try {
      const formData = new FormData()
      formData.set('fullName', data.fullName)
      formData.set('email', data.email)
      formData.set('phone', data.phone)
      formData.set('jobTarget', data.jobTarget || '')
      formData.set('experienceYears', data.experienceYears)
      formData.set('message', data.message || '')
      formData.set('gdprConsent', String(data.gdprConsent))
      formData.set('faxNumber', data.faxNumber || '')
      if (resumeFile) {
        formData.set('resume', resumeFile)
      }

      const response = await submitJobApplicationAction(formData)
      if (response.success) {
        setCandidateSubmitted(true)
        resetCandidateForm()
        setResumeFileName('')
        setResumeFile(null)
        setFileInputKey((k) => k + 1)
      } else {
        toast.error(response.error || 'Une erreur est survenue.')
      }
    } catch {
      toast.error('Erreur réseau. Veuillez réessayer.')
    } finally {
      setCandidatePending(false)
    }
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white text-[#3C3C3B] py-16 lg:py-24 border-b border-slate-200">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-white to-slate-100/80" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-[#719363] border border-slate-200 shadow-sm">
              <Sparkles className="h-4 w-4 text-[#719363]" />
              <span>Pôle Recrutement & Partenariats GIC</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-[#3C3C3B] tracking-tight leading-tight">
              Solutions de Personnel & <br className="hidden sm:inline" />
              <span className="text-[#719363]">Opportunités de Carrière BTP</span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed font-normal">
              Que vous soyez une <strong className="text-[#3C3C3B] font-bold">entreprise du Bâtiment</strong> à la recherche d’équipes qualifiées et réactives, ou un <strong className="text-[#3C3C3B] font-bold">professionnel du secteur</strong> souhaitant faire évoluer sa carrière, GIC met son expertise à votre service.
            </p>

            {/* Quick Switch Badges */}
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => setActiveTab('societes')}
                className={cn(
                  "inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold transition-all duration-200 text-sm shadow-md",
                  activeTab === 'societes'
                    ? "bg-[#345030] text-white shadow-lg ring-2 ring-[#345030]/40 font-bold"
                    : "bg-[#719363] text-white hover:bg-[#719363]/90 font-semibold"
                )}
              >
                <Building2 className="h-5 w-5" />
                <span>Pour les Entreprises / Sociétés</span>
              </button>

              <button
                onClick={() => setActiveTab('personnel')}
                className={cn(
                  "inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold transition-all duration-200 text-sm shadow-md",
                  activeTab === 'personnel'
                    ? "bg-[#345030] text-white shadow-lg ring-2 ring-[#345030]/40 font-bold"
                    : "bg-[#719363] text-white hover:bg-[#719363]/90 font-semibold"
                )}
              >
                <Users className="h-5 w-5" />
                <span>Pour le Personnel & Candidats</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <section className="py-12 lg:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Tabs Header */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-200/70 border border-slate-300 shadow-inner max-w-xl w-full">
            <button
              onClick={() => setActiveTab('societes')}
              className={cn(
                "flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2",
                activeTab === 'societes'
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              <Building2 className="h-4 w-4 text-emerald-700" />
              <span>Demande de Renfort (Sociétés)</span>
            </button>

            <button
              onClick={() => setActiveTab('personnel')}
              className={cn(
                "flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2",
                activeTab === 'personnel'
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              <UserCheck className="h-4 w-4 text-emerald-700" />
              <span>Candidatures & Emploi</span>
            </button>
          </div>
        </div>

        {/* TAB 1: POUR LES ENTREPRISES & SOCIÉTÉS */}
        {activeTab === 'societes' && (
          <div className="space-y-16 animate-fadeIn">
            {/* Features Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
                  <HardHat className="h-6 w-6 text-emerald-700" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Équipes Qualifiées BTP & VRD</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mise à disposition ou détachement d’équipes expertes en terrassement, maçonnerie générale, voirie et rénovation de bâtiments.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
                  <Clock className="h-6 w-6 text-emerald-700" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Réactivité & Délais Maîtrisés</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Capacité d&apos;intervention rapide sur vos chantiers sous 48h à 72h pour pallier vos pics de charge ou contraintes de livraisons.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
                  <ShieldCheck className="h-6 w-6 text-emerald-700" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Conformité & Habilitations</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Personnel formé aux normes de sécurité en vigueur, disposant des habilitations requis (CACES, AIPR, Électrique) et assurance décennale.
                </p>
              </div>
            </div>

            {/* B2B Request Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl max-w-4xl mx-auto">
              <div className="border-b border-slate-200 pb-6 mb-8 text-center sm:text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Formulaire Entreprises</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Formuler une demande de personnel qualifié</h2>
                <p className="text-slate-600 text-sm mt-1">
                  Remplissez ce formulaire pour obtenir un devis de mise à disposition d’équipes ou de sous-traitance adaptée.
                </p>
              </div>

              {companySubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Demande transmise avec succès !</h3>
                  <p className="text-slate-700 max-w-md mx-auto text-sm">
                    Notre responsable du pôle partenariats B2B étudie votre besoin et vous recontactera sous 24h ouvrées.
                  </p>
                  <button
                    onClick={() => setCompanySubmitted(false)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 transition-colors mt-2"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCompanySubmit(onCompanySubmit)} className="space-y-6">
                  {/* Honeypot field (invisible to users) */}
                  <div className="absolute top-0 left-0 w-0 h-0 overflow-hidden opacity-0 -z-50 pointer-events-none">
                    <label htmlFor="company-faxNumber">N&apos;écrivez rien ici</label>
                    <input
                      id="company-faxNumber"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...registerCompany('faxNumber')}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Raison sociale / Société *</label>
                      <input
                        type="text"
                        placeholder="Ex: Eiffage, Bouygues, BTP Solutions..."
                        {...registerCompany('companyName')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      />
                      {companyErrors.companyName && (
                        <p className="text-xs text-red-600 mt-1">{companyErrors.companyName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Nom & Prénom du Responsable *</label>
                      <input
                        type="text"
                        placeholder="Jean Dupont"
                        {...registerCompany('contactName')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      />
                      {companyErrors.contactName && (
                        <p className="text-xs text-red-600 mt-1">{companyErrors.contactName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Email Professionnel *</label>
                      <input
                        type="email"
                        placeholder="contact@votre-entreprise.fr"
                        {...registerCompany('email')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      />
                      {companyErrors.email && (
                        <p className="text-xs text-red-600 mt-1">{companyErrors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Téléphone *</label>
                      <input
                        type="tel"
                        placeholder="01 23 45 67 89"
                        {...registerCompany('phone')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      />
                      {companyErrors.phone && (
                        <p className="text-xs text-red-600 mt-1">{companyErrors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Corps de métier recherché *</label>
                      <select
                        {...registerCompany('needType')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      >
                        <option value="Renfort d'équipe VRD">Renfort d&apos;équipe VRD & Terrassement</option>
                        <option value="Maçonnerie Gros Oeuvre">Maçonnerie Gros Œuvre</option>
                        <option value="Second Oeuvre & Finitions">Second Œuvre & Finitions</option>
                        <option value="Encadrement & Chef de chantier">Encadrement / Chef de chantier</option>
                        <option value="Équipe complète clé en main">Équipe complète clé en main</option>
                      </select>
                      {companyErrors.needType && (
                        <p className="text-xs text-red-600 mt-1">{companyErrors.needType.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Effectif estimé *</label>
                      <select
                        {...registerCompany('headcount')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      >
                        <option value="1 personne">1 intervenant</option>
                        <option value="2 à 5 personnes">2 à 5 compagnons</option>
                        <option value="6 à 15 personnes">6 à 15 compagnons</option>
                        <option value="Plus de 15 personnes">Plus de 15 personnes (Grand chantier)</option>
                      </select>
                      {companyErrors.headcount && (
                        <p className="text-xs text-red-600 mt-1">{companyErrors.headcount.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Précisions sur le chantier ou besoins spécifiques</label>
                    <textarea
                      rows={4}
                      placeholder="Indiquez la localisation, la date de début souhaitée, la durée estimée et les spécificités de vos travaux..."
                      {...registerCompany('message')}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                    />
                    {companyErrors.message && (
                      <p className="text-xs text-red-600 mt-1">{companyErrors.message.message}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-start space-x-3 pt-2">
                      <input
                        id="company-gdprConsent"
                        type="checkbox"
                        checked={companyGdprConsent}
                        onChange={(e) => setCompanyValue('gdprConsent', e.target.checked, { shouldValidate: true })}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#345030] focus:ring-[#345030]"
                      />
                      <label htmlFor="company-gdprConsent" className="text-xs text-slate-500 leading-normal cursor-pointer">
                        En cochant cette case, j&apos;accepte que Gestion Immobilière Consulting (GIC) traite ces coordonnées dans le but strict d&apos;étudier cette demande de renfort. Ces données ne seront jamais transmises à des tiers.
                      </label>
                    </div>
                    {companyErrors.gdprConsent && (
                      <p className="text-xs text-red-600 mt-1">{companyErrors.gdprConsent.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={companyPending}
                    className="w-full py-4 px-6 rounded-xl bg-[#345030] text-white font-bold hover:bg-[#719363] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#345030]/20 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                    <span>{companyPending ? 'Envoi en cours...' : 'Envoyer la demande de renfort'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: POUR LE PERSONNEL & CANDIDATS */}
        {activeTab === 'personnel' && (
          <div className="space-y-16 animate-fadeIn">
            {/* Job Offers Header */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Carrières & Opportunités</span>
              <h2 className="text-3xl font-bold text-slate-900">Nos Postes à Pourvoir</h2>
              <p className="text-slate-600 text-sm">
                Découvrez nos opportunités actuelles ou transmettez-nous une candidature spontanée pour rejoindre nos équipes sur le terrain ou en encadrement.
              </p>
            </div>

            {/* Job Offers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobOffers.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200">
                        {job.contract}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">{job.location}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{job.description}</p>

                    <div className="pt-2">
                      <h4 className="text-xs font-bold uppercase text-slate-700 mb-2">Profil & Prérequis :</h4>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {job.requirements.map((req, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <BadgeCheck className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Expérience : {job.experience}</span>
                    <button
                      onClick={() => {
                        setCandidateValue('jobTarget', job.id, { shouldValidate: true })
                        const formElement = document.getElementById('candidate-form')
                        formElement?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
                    >
                      <span>Postuler à cette offre</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Candidate Application Form */}
            <div id="candidate-form" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl max-w-4xl mx-auto scroll-mt-28">
              <div className="border-b border-slate-200 pb-6 mb-8 text-center sm:text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Formulaire de Candidature</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Rejoindre les équipes GIC</h2>
                <p className="text-slate-600 text-sm mt-1">
                  Transmettez-nous vos coordonnées et vos compétences. Nous étudions chaque profil avec attention.
                </p>
              </div>

              {candidateSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Candidature enregistrée !</h3>
                  <p className="text-slate-700 max-w-md mx-auto text-sm">
                    Merci pour votre intérêt pour GIC. Notre équipe RH analysera votre profil et prendra contact avec vous rapidement.
                  </p>
                  <button
                    onClick={() => setCandidateSubmitted(false)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 transition-colors mt-2"
                  >
                    Envoyer une autre candidature
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCandidateSubmit(onCandidateSubmit)} className="space-y-6">
                  {/* Honeypot field (invisible to users) */}
                  <div className="absolute top-0 left-0 w-0 h-0 overflow-hidden opacity-0 -z-50 pointer-events-none">
                    <label htmlFor="candidate-faxNumber">N&apos;écrivez rien ici</label>
                    <input
                      id="candidate-faxNumber"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...registerCandidate('faxNumber')}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Nom & Prénom *</label>
                      <input
                        type="text"
                        placeholder="Marc Moreau"
                        {...registerCandidate('fullName')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      />
                      {candidateErrors.fullName && (
                        <p className="text-xs text-red-600 mt-1">{candidateErrors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Email *</label>
                      <input
                        type="email"
                        placeholder="marc.moreau@email.fr"
                        {...registerCandidate('email')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      />
                      {candidateErrors.email && (
                        <p className="text-xs text-red-600 mt-1">{candidateErrors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Téléphone *</label>
                      <input
                        type="tel"
                        placeholder="06 12 34 56 78"
                        {...registerCandidate('phone')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      />
                      {candidateErrors.phone && (
                        <p className="text-xs text-red-600 mt-1">{candidateErrors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Poste visé *</label>
                      <select
                        {...registerCandidate('jobTarget')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      >
                        <option value="spontanee">Candidature Spontanée (Tout profil)</option>
                        {jobOffers.map((job) => (
                          <option key={job.id} value={job.id}>
                            {job.title} ({job.contract})
                          </option>
                        ))}
                      </select>
                      {candidateErrors.jobTarget && (
                        <p className="text-xs text-red-600 mt-1">{candidateErrors.jobTarget.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Niveau d&apos;expérience BTP *</label>
                      <select
                        {...registerCandidate('experienceYears')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                      >
                        <option value="Débutant / Apprenti">Moins de 1 an / Débutant</option>
                        <option value="1 à 3 ans">1 à 3 ans</option>
                        <option value="3 à 5 ans">3 à 5 ans</option>
                        <option value="Plus de 5 ans">Plus de 5 ans (Senior / Expert)</option>
                      </select>
                      {candidateErrors.experienceYears && (
                        <p className="text-xs text-red-600 mt-1">{candidateErrors.experienceYears.message}</p>
                      )}
                    </div>

                    {/* File Upload UI */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Curriculum Vitae (CV)</label>
                      <div className="relative border-2 border-dashed border-slate-300 rounded-xl p-3 bg-slate-50 hover:bg-slate-100/80 transition-colors cursor-pointer flex items-center justify-center gap-2">
                        <input
                          key={fileInputKey}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) {
                              setResumeFileName(file.name)
                              setResumeFile(file)
                            }
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                        <Upload className="h-5 w-5 text-slate-500" />
                        <span className="text-xs font-semibold text-slate-700 truncate">
                          {resumeFileName || 'Joindre votre CV (PDF, DOCX)'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Présentation / Qualifications clés</label>
                    <textarea
                      rows={4}
                      placeholder="Décrivez brièvement votre parcours, vos habilitations (CACES, AIPR, permis) et ce qui vous motive à nous rejoindre..."
                      {...registerCandidate('message')}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-slate-50/50"
                    />
                    {candidateErrors.message && (
                      <p className="text-xs text-red-600 mt-1">{candidateErrors.message.message}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-start space-x-3 pt-2">
                      <input
                        id="candidate-gdprConsent"
                        type="checkbox"
                        checked={candidateGdprConsent}
                        onChange={(e) => setCandidateValue('gdprConsent', e.target.checked, { shouldValidate: true })}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#345030] focus:ring-[#345030]"
                      />
                      <label htmlFor="candidate-gdprConsent" className="text-xs text-slate-500 leading-normal cursor-pointer">
                        En cochant cette case, j&apos;accepte que Gestion Immobilière Consulting (GIC) traite ces données (et le CV joint le cas échéant) dans le but strict d&apos;étudier cette candidature. Ces données ne seront jamais transmises à des tiers.
                      </label>
                    </div>
                    {candidateErrors.gdprConsent && (
                      <p className="text-xs text-red-600 mt-1">{candidateErrors.gdprConsent.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={candidatePending}
                    className="w-full py-4 px-6 rounded-xl bg-[#345030] text-white font-bold hover:bg-[#719363] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#345030]/20 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                    <span>{candidatePending ? 'Envoi en cours...' : 'Soumettre ma candidature'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </section>

      {/* CTA Bottom Section */}
      <section className="bg-[#3C3C3B] text-white py-12 border-t border-[#345030]/40 mb-10 sm:mb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h3 className="text-2xl font-bold">Une question directe concernant le recrutement ou nos prestations ?</h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Notre service des ressources humaines et nos conducteurs de travaux restent joignables par téléphone pour répondre à vos demandes spécifiques.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <a
              href="tel:0184252069"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#3C3C3B] font-bold hover:bg-slate-100 transition-colors text-sm shadow-md"
            >
              <span>Contacter le Service RH</span>
              <ArrowRight className="h-4 w-4 text-[#345030]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
