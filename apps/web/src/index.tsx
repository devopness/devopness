import 'babel-polyfill'

import { SnackbarProvider } from 'notistack'
import { ErrorBoundary } from 'react-error-boundary'

import 'normalize.css'

import { RouterProvider } from '@tanstack/react-router'
import { ContextProviders } from 'src/context'
import iconLoader from 'src/helpers/iconLoader'
import { IconContainer } from 'src/hooks/notification/styled'
import { BannerErrorBoundary } from 'src/router/templates/BannerErrorBoundary'
import { router } from 'src/tanstack-router'

export function App() {
  return (
    <SnackbarProvider
      maxSnack={3}
      style={{
        fontFamily: 'Roboto',
      }}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      autoHideDuration={5000}
      iconVariant={{
        success: <IconContainer>{iconLoader('success', 16)}</IconContainer>,
        error: <IconContainer>{iconLoader('error', 16)}</IconContainer>,
        warning: <IconContainer>{iconLoader('warning', 16)}</IconContainer>,
      }}
    >
      <ErrorBoundary fallback={<BannerErrorBoundary />}>
        {/*
          The `ContextProviders` component sets up custom contexts such as `RoutesProvider`
          and `BreadcrumbProvider`.
          By wrapping `RouterProvider` here, we ensure all TanStack Router routes
          inherit these contexts seamlessly.
        */}
        <ContextProviders>
          <RouterProvider router={router} />
        </ContextProviders>
      </ErrorBoundary>
    </SnackbarProvider>
  )
}
