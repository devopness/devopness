import React from 'react'

import { BreadcrumbProvider } from './breadcrumb.context'

interface Props {
  children: React.ReactNode
}

function ContextProviders({ children }: Props) {
  return <BreadcrumbProvider>{children}</BreadcrumbProvider>
}

export { ContextProviders }
