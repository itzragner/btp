/**
 * Supprime le bruit console en développement quand Postgres n'est pas encore démarré
 * localement (les pages continuent de fonctionner grâce aux données de secours).
 * Import à effet de bord uniquement — à importer une fois par arbre racine (marketing, payload).
 */
if (typeof window === 'undefined' && process.env.NODE_ENV === 'development') {
  const originalConsoleError = console.error
  console.error = (...args) => {
    const errorString = args
      .map((arg) => {
        if (arg === undefined) return 'undefined'
        if (arg === null) return 'null'
        if (arg instanceof Error) return arg.stack || arg.message
        if (typeof arg === 'object') {
          try {
            return JSON.stringify(arg)
          } catch {
            return String(arg)
          }
        }
        return String(arg)
      })
      .join(' ')

    const shouldSuppress =
      errorString.includes('unhandledRejection') ||
      errorString.includes('ECONNREFUSED') ||
      errorString.includes('Postgres') ||
      errorString.includes('pg-pool') ||
      errorString.trim() === 'undefined' ||
      errorString.trim() === '⨯ "unhandledRejection:" undefined' ||
      errorString.trim() === '⨯ "unhandledRejection: " undefined'

    if (shouldSuppress) {
      console.warn('[Offline Dev Overlay Bypass]:', ...args)
      return
    }
    originalConsoleError(...args)
  }
}
