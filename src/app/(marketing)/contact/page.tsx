import AProposPage, { generateMetadata } from '../a-propos/page'

// La page Contact est fusionnée dans À Propos (bloc coordonnées / horaires / devis). Le revalidate
// doit être déclaré ici aussi : les options de segment ne sont pas héritées par ré-export.
export const revalidate = 60

export { generateMetadata }
export default AProposPage
