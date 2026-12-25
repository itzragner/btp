/**
 * Enregistre scripts/company-info.json dans les Coordonnées de l'entreprise (global Payload).
 * Usage : pnpm payload run scripts/apply-company-info.ts
 * Les mêmes champs restent ensuite modifiables dans /admin.
 */
import { readFile } from 'fs/promises'
import { getPayload } from 'payload'
import config from '../payload.config'

const data = JSON.parse(await readFile(new URL('./company-info.json', import.meta.url), 'utf8'))
const payload = await getPayload({ config })
const current = await payload.findGlobal({ slug: 'site-settings' })

await payload.updateGlobal({
  slug: 'site-settings',
  // Les groupes sont fusionnés pour conserver ce que le fichier ne précise pas (nom de l'hébergeur).
  data: { ...data, hosting: { ...current.hosting, ...data.hosting } },
})

console.log("Coordonnées de l'entreprise mises à jour.")
process.exit(0)
