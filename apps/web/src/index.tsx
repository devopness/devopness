'use client'

// Patch: ensure ReactDOM.findDOMNode exists in Turbopack/Next compiled builds
import './shims/react-dom-finddom'
import 'babel-polyfill'

import { SnackbarProvider } from 'notistack'
import { ErrorBoundary } from 'react-error-boundary'
import iconLoader from 'src/helpers/iconLoader'
import { IconContainer } from 'src/hooks/notification/styled'
import { BannerErrorBoundary } from 'src/router/templates/BannerErrorBoundary'

import Router from './app/components/Router'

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
        <Router />
      </ErrorBoundary>
    </SnackbarProvider>
  )
}
