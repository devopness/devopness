'use client'

import { Fragment, Suspense } from 'react'
import { ClerkProvider } from '@clerk/clerk-react'
import LoadStarship from 'src/app/_components/LoadStarship'
import { useUiReactUtilities } from 'src/context/uiReactUtilities.context'
import { ClerkAuthHandler } from 'src/services/clerk/auth'
import { ClerkOverrides } from 'src/styles/clerkOverride'

interface AuthProviderProps {
  children: React.ReactNode
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY

  if (!PUBLISHABLE_KEY) {
    throw new Error('Missing Publishable Key')
  }

  const { isLoadingUtilities, getColor } = useUiReactUtilities()

  if (!getColor || isLoadingUtilities) {
    return <Suspense fallback={<LoadStarship />}></Suspense>
  }

  return (
    <Fragment>
      <ClerkOverrides $getColor={getColor} />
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
        <ClerkAuthHandler>{children}</ClerkAuthHandler>
      </ClerkProvider>
    </Fragment>
  )
}
