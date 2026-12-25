'use client'

import { createContext, useContext } from 'react'

/** Sous-ensemble des Coordonnées de l'entreprise (/admin) nécessaire aux Client Components. */
export interface CompanyInfo {
  legalName: string
  brandName: string
  telephone: string
  email: string
  shopEnabled: boolean
}

const CompanyContext = createContext<CompanyInfo | null>(null)

export function CompanyProvider({ value, children }: { value: CompanyInfo; children: React.ReactNode }) {
  return <CompanyContext.Provider value={value}>{children}</CompanyContext.Provider>
}

export function useCompany(): CompanyInfo {
  const company = useContext(CompanyContext)
  if (!company) throw new Error('useCompany doit être utilisé sous <CompanyProvider>')
  return company
}
