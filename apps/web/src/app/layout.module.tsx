import 'normalize.css'

import { ContextProviders } from 'src/context'
import { UiReactUtilitiesProvider } from 'src/context/uiReactUtilities.context'
import StyledComponentsRegistry from 'src/library/styledComponentsRegistry'
import AuthProvider from 'src/providers/auth.provider'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta
          httpEquiv="X-UA-Compatible"
          content="ie=edge"
        />
        <meta
          name="theme-color"
          content="#786efd"
        />
        <meta
          name="google"
          content="notranslate"
        />
        <link
          rel="shortcut icon"
          type="image/png"
          href="https://assets.devopness.com/images/logo.png"
        />
        <link
          rel="prefetch"
          type="image/png"
          href="https://assets.devopness.com/images/logo_devopness_beta.png"
        />
        <link
          rel="prefetch"
          type="image/png"
          href="https://assets.devopness.com/images/logo_devopness_alfa.png"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
        />
        <link
          rel="dns-prefetch"
          href="https://assets.devopness.com/"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&amp;family=Roboto:wght@300;400;500&amp;display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <noscript>
          <p>Your need JavaScript to see this app</p>
        </noscript>

        <StyledComponentsRegistry>
          <UiReactUtilitiesProvider>
            <AuthProvider>
              <ContextProviders>{children}</ContextProviders>
            </AuthProvider>
          </UiReactUtilitiesProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
