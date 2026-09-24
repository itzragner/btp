/**
 * Rend un bloc de données structurées JSON-LD. Le payload est échappé pour éviter
 * toute injection XSS via dangerouslySetInnerHTML (recommandation officielle Next.js).
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
