import React from 'react'

export const getTextContent = (node: React.ReactNode): string => {
  // Handle falsy values
  if (!node) return ''

  // Handle primitive types
  if (typeof node === 'string') return node
  if (typeof node === 'number') return String(node)

  // Handle arrays (e.g. multiple children)
  if (Array.isArray(node)) {
    return node.map(getTextContent).join('')
  }

  // Handle React elements
  if (React.isValidElement(node)) {
    const children = node.props.children
    return getTextContent(children)
  }

  // Handle any other cases
  return ''
}
