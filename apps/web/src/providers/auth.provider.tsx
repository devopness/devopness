import { Fragment } from 'react'
import { ClerkProvider } from '@clerk/clerk-react'
import { getColor } from '@devopness/ui-react'
import { ClerkAuthHandler } from 'src/services/clerk/auth'
import { ClerkOverrides } from 'src/styles/clerkOverride'

interface AuthProviderProps {
  children: React.ReactNode
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

  if (!PUBLISHABLE_KEY) {
    throw new Error('Missing Publishable Key')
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
