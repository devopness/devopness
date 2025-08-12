import React from 'react'

import { BreadcrumbProvider } from './breadcrumb.context'
import { RoutesProvider } from './routes.context'

interface Props {
  children: React.ReactNode
}

function ContextProviders({ children }: Props) {
  return (
    <RoutesProvider>
      <BreadcrumbProvider>{children}</BreadcrumbProvider>
    </RoutesProvider>
  )
}

export { ContextProviders }
