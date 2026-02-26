import { ReactNode } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import {
  createRootRoute,
  HeadContent,
  Navigate,
  Outlet,
  useLocation,
  useMatches,
} from '@tanstack/react-router'
import ReachRouter from 'src/app/components/Router'
import { ContextProviders } from 'src/context'
import { setRedirectPathCookie } from 'src/helpers/redirectPath'
import SWRConfigProvider from 'src/providers/swrConfig.provider'
import PrivatePage from 'src/router/templates/PrivatePage'
import { useAuth } from 'src/services/clerk/auth'

function AuthGuard({ children }: { children: ReactNode }) {
  const { isLogged, isLoaded } = useAuth()
  const location = useLocation()

  setRedirectPathCookie(location.href)

  if (!isLoaded) {
    return <LoadStarship isFullContainer />
  }

  if (!isLogged) {
    return (
      <Navigate
        to={'/signin' as any}
        replace
      />
    )
  }

  return <>{children}</>
}

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const matches = useMatches()
  const pathname = useLocation().pathname

  // The root route (this file) is always present in matches[0].
  // If matches.length > 1, it means a child route was matched and will be rendered inside the Outlet.
  // More details:
  // useMatches hook: https://tanstack.com/router/latest/docs/framework/react/api/router/useMatchesHook
  // Outlet component: https://tanstack.com/router/latest/docs/framework/react/guide/outlets
  const hasMatchedChild = matches.length > 1
  const isPublicPath = new RegExp(
    `^/(${[
      'signin',
      'signup',
    ]
      .map((path) => path)
      .join('|')})/?$`
  ).test(pathname)

  if (hasMatchedChild) {
    return (
      <ContextProviders>
        <HeadContent />
        {isPublicPath ? (
          <Outlet />
        ) : (
          <SWRConfigProvider>
            <AuthGuard>
              <PrivatePage useLegacyNavigation={false}>
                <Outlet />
              </PrivatePage>
            </AuthGuard>
          </SWRConfigProvider>
        )}
      </ContextProviders>
    )
  }

  // If no child route is matched, fall back to the legacy router and render its content
  // as a catch-all route.
  return <ReachRouter />
}
