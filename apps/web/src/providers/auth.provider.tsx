import { Fragment } from 'react'
import { ClerkProvider } from '@clerk/clerk-react'
import { getColor } from '@devopness/ui-react'
import logoImageUrl from 'src/assets/images/logo-devopness-primary.svg'
import { BannerErrorBoundaryFallback } from 'src/components/Banners/BannerErrorBoundary'
import { ClerkAuthHandler } from 'src/services/clerk/auth'
import { ClerkOverrides } from 'src/styles/clerkOverride'
import { ErrorBoundary } from 'react-error-boundary'

interface AuthProviderProps {
  /** App content waits here until Clerk is ready */
  children: React.ReactNode
}

/**
 * AuthProvider owns only Clerk setup and Clerk-related runtime failures.
 *
 * Generic browser startup validation happens one layer above this provider so
 * auth does not become the place where all startup problems are handled.
 */
export default function AuthProvider({ children }: AuthProviderProps) {
  const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim()

  return (
    <Fragment>
      <ClerkOverrides $getColor={getColor} />
      <ErrorBoundary FallbackComponent={BannerErrorBoundaryFallback}>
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
              socialButtonsBlockButton: 'socialButtons',
              footerActionLink: 'footerPagesLink',
              alternativeMethodsBlockButton: 'alternativeMethodsBlockButton',
              formFieldInputShowPasswordButton:
                'formFieldInputShowPasswordButton',
              formFieldAction: 'formFieldAction',
              footer: 'footer',
            },
            layout: {
              logoImageUrl,
              socialButtonsVariant: 'blockButton',
            },
          }}
          localization={{
            socialButtonsBlockButton: 'Continue with {{provider|titleize}}',
            socialButtonsBlockButtonManyInView:
              'Continue with {{provider|titleize}}',
            formFieldInputPlaceholder__username: 'your-name',
            formFieldInputPlaceholder__emailAddress: 'you@company.com',
            formFieldInputPlaceholder__password: '',
            signIn: {
              start: {
                subtitle: 'Welcome back.',
                actionText: 'New to Devopness?',
                actionLink: 'Create an account',
              },
            },
          }}
          publishableKey={PUBLISHABLE_KEY}
        >
          <ClerkAuthHandler>{children}</ClerkAuthHandler>
        </ClerkProvider>
      </ErrorBoundary>
    </Fragment>
  )
}
