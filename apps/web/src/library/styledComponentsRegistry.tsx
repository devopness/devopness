'use client'

import { useServerInsertedHTML } from 'next/navigation'
import { Fragment, useState } from 'react'
import { ServerStyleSheet, StyleSheetManager } from 'styled-components'

interface StyledComponentsRegistryProps {
  children: React.ReactNode
}

export default function StyledComponentsRegistry({
  children,
}: StyledComponentsRegistryProps) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://react.dev/reference/react/useState#lazy-initial-state
  const [
    styledComponentsStyleSheet,
  ] = useState(() => new ServerStyleSheet())

  useServerInsertedHTML(() => {
    const styles = styledComponentsStyleSheet.getStyleElement()

    styledComponentsStyleSheet.instance.clearTag()

    return <Fragment>{styles}</Fragment>
  })

  if (typeof window !== 'undefined') {
    return <Fragment>{children}</Fragment>
  }

  return (
    <StyleSheetManager sheet={styledComponentsStyleSheet.instance}>
      {children}
    </StyleSheetManager>
  )
}
