import GicLogo from '@/components/ui/GicLogo'

/** Remplace le logo Payload par défaut (page de connexion et header admin) par la Charte GIC 2026. */
export function Logo() {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 0' }}>
      <GicLogo variant="horizontal" className="h-10 text-[18px]" />
    </div>
  )
}
