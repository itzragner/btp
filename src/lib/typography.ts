/**
 * Typographie et césures oratoires françaises.
 * 
 * Remplace l'espace suivant les prépositions, conjonctions, articles, pronoms possessifs
 * et adjectifs qualificatifs clés par une espace insécable (\u00A0) afin d'empêcher :
 * 1. Les prépositions ou articles orphelins en fin de ligne (de, des, du, et, &, vos, votre, etc.).
 * 2. La séparation d'un adjectif initial de son nom (Derniers aménagements, Dernières rénovations, etc.).
 */
export function formatOratoricalText(text?: string | null): string {
  if (!text || typeof text !== 'string') return text || ''

  return text
    // 1. Prépositions & mots grammaticaux courts : lie au mot suivant avec \u00A0
    .replace(
      /\b(de|du|des|à|au|aux|en|dans|sur|sous|par|pour|avec|sans|et|ou|le|la|les|un|une|vos|votre|nos|notre|ce|ces|cet|cette)\s+/gi,
      '$1\u00A0'
    )
    // 2. Esperluette & : lie au mot suivant
    .replace(/(&)\s+/g, '$1\u00A0')
    // 3. Adjectifs initiaux : lie au nom suivant
    .replace(
      /\b(derniers|dernières|dernier|dernière|premier|premiers|première|premières|grands|grandes|grand|grande|nouveaux|nouvelles|nouveau|nouvelle)\s+/gi,
      '$1\u00A0'
    )
}
