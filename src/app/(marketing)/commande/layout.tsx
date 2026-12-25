import { notFound } from 'next/navigation'
import { getOrganization } from '@/lib/seo/organization'

export const revalidate = 60

/** 404 tant que la boutique est masquée (/admin → Coordonnées → « Afficher la boutique »). */
export default async function ShopGateLayout({ children }: { children: React.ReactNode }) {
  const { shopEnabled } = await getOrganization()
  if (!shopEnabled) notFound()
  return children
}
