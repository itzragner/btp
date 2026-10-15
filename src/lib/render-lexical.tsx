import React from 'react'

export function renderLexical(node: any): React.ReactNode {
  if (!node) return null

  // Payload stocke les champs richText sous la forme { root: {...} } : on descend dans root.
  if (!node.type && node.root) return renderLexical(node.root)

  if (node.type === 'root') {
    return (
      <div className="space-y-4">
        {node.children?.map((child: any, i: number) => (
          <React.Fragment key={i}>{renderLexical(child)}</React.Fragment>
        ))}
      </div>
    )
  }

  if (node.type === 'paragraph') {
    return (
      <p className="text-base text-muted-foreground leading-relaxed">
        {node.children?.map((child: any, i: number) => (
          <React.Fragment key={i}>{renderLexical(child)}</React.Fragment>
        ))}
      </p>
    )
  }

  if (node.type === 'heading') {
    const Tag = node.tag || 'h3'
    const classes = {
      h1: 'text-3xl sm:text-4xl font-extrabold text-secondary mt-8 mb-4',
      h2: 'text-2xl sm:text-3xl font-bold text-secondary mt-6 mb-3',
      h3: 'text-xl sm:text-2xl font-bold text-secondary mt-4 mb-2',
      h4: 'text-lg sm:text-xl font-bold text-secondary mt-2 mb-2',
      h5: 'text-base font-bold text-secondary mt-2 mb-2',
      h6: 'text-sm font-bold text-secondary mt-2 mb-2',
    }[Tag as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'] || 'text-xl font-bold text-secondary'

    return (
      <Tag className={classes}>
        {node.children?.map((child: any, i: number) => (
          <React.Fragment key={i}>{renderLexical(child)}</React.Fragment>
        ))}
      </Tag>
    )
  }

  if (node.type === 'list') {
    const Tag = node.tag === 'ol' ? 'ol' : 'ul'
    const listClass =
      Tag === 'ol'
        ? 'list-decimal pl-6 space-y-2 text-muted-foreground'
        : 'list-disc pl-6 space-y-2 text-slate-600'
    return (
      <Tag className={listClass}>
        {node.children?.map((child: any, i: number) => (
          <React.Fragment key={i}>{renderLexical(child)}</React.Fragment>
        ))}
      </Tag>
    )
  }

  if (node.type === 'listitem') {
    return (
      <li className="text-base">
        {node.children?.map((child: any, i: number) => (
          <React.Fragment key={i}>{renderLexical(child)}</React.Fragment>
        ))}
      </li>
    )
  }

  if (node.type === 'text') {
    let text = node.text
    if (!text) return null
    
    // Lexical formats: 1 = Bold, 2 = Italic, 4 = Underline
    if (node.format & 1 && node.format & 2) {
      return <strong className="font-bold text-secondary"><em>{text}</em></strong>
    }
    if (node.format & 1) {
      return <strong className="font-bold text-secondary">{text}</strong>
    }
    if (node.format & 2) {
      return <em className="italic">{text}</em>
    }
    if (node.format & 4) {
      return <span className="underline">{text}</span>
    }
    return <span>{text}</span>
  }

  if (node.type === 'link') {
    return (
      <a
        href={node.fields?.url}
        target={node.fields?.newTab ? '_blank' : undefined}
        rel="noopener noreferrer"
        className="text-primary hover:underline font-semibold"
      >
        {node.children?.map((child: any, i: number) => (
          <React.Fragment key={i}>{renderLexical(child)}</React.Fragment>
        ))}
      </a>
    )
  }

  return null
}
