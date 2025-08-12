import 'babel-polyfill'

import React from 'react'
import ReactBreakpoints from 'react-breakpoints'
import ReactDOM from 'react-dom/client'
import { ErrorBoundary } from 'react-error-boundary'
import { Provider } from 'react-redux'

import { ClerkProvider } from '@clerk/clerk-react'
import { SnackbarProvider } from 'notistack'

import 'normalize.css'

import Router from './app/components/Router'
import { ContextProviders } from './context'
import { generateStore } from './redux/store'
import { ClerkOverrides } from './styles/clerkOverride'
import iconLoader from 'src/helpers/iconLoader'
import { IconContainer } from 'src/hooks/notification/styled'
import { BannerErrorBoundary } from 'src/router/templates/BannerErrorBoundary'
import { ClerkAuthHandler } from 'src/services/clerk/auth'

const store = generateStore()

const breakpoints = {
  mobile: 320,
  medium: 960,
}

function App() {
  const PUBLISHABLE_KEY = process.env.CLERK_PUBLISHABLE_KEY

  if (!PUBLISHABLE_KEY) {
    throw new Error('Missing Publishable Key')
  }

  return (
    <>
      <ClerkOverrides />
      <ClerkProvider
        appearance={{
          variables: {
            fontFamily: 'Roboto, Montserrat, sans-serif',
          },
          elements: {
            cardBox: 'cardBox',
            card: 'card',
            formFieldInput: 'formFieldInput',
            formFieldInputError: 'formFieldInputError',
            formFieldLabel: 'formFieldLabel',
            formButtonPrimary: 'formButtonPrimary',
            socialButtonsIconButton: 'socialButtons',
            footerActionLink: 'footerPagesLink',
            alternativeMethodsBlockButton: 'alternativeMethodsBlockButton',
            formFieldInputShowPasswordButton:
              'formFieldInputShowPasswordButton',
            formFieldAction: 'formFieldAction',
            footer: 'footer',
          },
          layout: {
            socialButtonsVariant: 'blockButton',
          },
        }}
        publishableKey={PUBLISHABLE_KEY}
      >
        <ClerkAuthHandler />
        <ContextProviders>
          <Provider store={store}>
            <ReactBreakpoints breakpoints={breakpoints}>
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
                  success: (
                    <IconContainer>{iconLoader('success', 16)}</IconContainer>
                  ),
                  error: (
                    <IconContainer>{iconLoader('error', 16)}</IconContainer>
                  ),
                  warning: (
                    <IconContainer>{iconLoader('warning', 16)}</IconContainer>
                  ),
                }}
              >
                <ErrorBoundary fallback={<BannerErrorBoundary />}>
                  <Router />
                </ErrorBoundary>
              </SnackbarProvider>
            </ReactBreakpoints>
          </Provider>
        </ContextProviders>
      </ClerkProvider>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root')!)
root.render(<App />)
