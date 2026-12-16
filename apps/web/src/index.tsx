import 'babel-polyfill'

import { SnackbarProvider } from 'notistack'
import { ErrorBoundary } from 'react-error-boundary'

import 'normalize.css'

import { RouterProvider } from '@tanstack/react-router'
import { ContextProviders } from 'src/context'
import iconLoader from 'src/helpers/iconLoader'
import { BannerErrorBoundaryFallback } from 'src/components/Banners/BannerErrorBoundary'
import { router } from 'src/tanstack-router'
import styled from 'styled-components'

export const IconContainer = styled.div`
  margin: 5px 5px 0 0;
`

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
      <ErrorBoundary FallbackComponent={BannerErrorBoundaryFallback}>
        {/*
          The `ContextProviders` component sets up custom contexts such as `BreadcrumbProvider`.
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
