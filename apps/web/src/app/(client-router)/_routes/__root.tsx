import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import {
  createRootRoute,
  HeadContent,
  Navigate,
  Outlet,
  useLocation,
  useMatches,
  useNavigate,
} from '@tanstack/react-router'
import { setRedirectPathCookie } from 'src/helpers/redirectPath'
import SWRConfigProvider from 'src/providers/swrConfig.provider'
import { BannerNotFoundContent } from 'src/router/templates/BannerNotFound'
import PrivatePage from 'src/router/templates/PrivatePage'
import { useAuth } from 'src/services/clerk/auth'

// Default private landing route used after sign-in and root redirect.
const LANDING_PAGE_LOGGED_IN_USER = import.meta.env
  .VITE_DEVOPNESS_WEB_APP_HOMEPAGE

/**
 * Normalize path values before comparison.
 * Keeps landing-path checks stable across trailing slash variants.
 */
function withoutTrailingSlash(pathname: string) {
  return pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname
}

// Wraps children with auth/session bootstrap for protected routes.
function AuthGuard({ children }: { children: ReactNode }) {
  const { isLogged, isLoaded } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  setRedirectPathCookie(location.href)

  useEffect(() => {
    // If Clerk finished loading and session is missing, send user to login.
    if (isLoaded && !isLogged) {
      navigate({ to: '/signin' as any, replace: true })
    }
  }, [
    isLoaded,
    isLogged,
    navigate,
  ])

  // Do not render protected content until auth is loaded and valid.
  if (!isLoaded || !isLogged) {
    return <LoadStarship isFullContainer />
  }

  return <>{children}</>
}

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => <BannerNotFoundContent />,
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
  // During a fast redirect from '/', TanStack can expose the target pathname before
  // the child route is fully resolved. In that narrow window, we keep UI neutral
  // and avoid rendering the 404 fallback.
  const isLandingPageRedirectTarget =
    !hasMatchedChild &&
    withoutTrailingSlash(pathname) === LANDING_PAGE_LOGGED_IN_USER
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
      <>
        <HeadContent />
        {isPublicPath ? (
          <Outlet />
        ) : (
          <SWRConfigProvider>
            <AuthGuard>
              <PrivatePage>
                <Outlet />
              </PrivatePage>
            </AuthGuard>
          </SWRConfigProvider>
        )}
      </>
    )
  }

  // Route-level redirect: users landing on '/' are sent to the authenticated home.
  if (pathname === '/') {
    return (
      <Navigate
        to={LANDING_PAGE_LOGGED_IN_USER}
        replace
      />
    )
  }

  // Handle the redirect bootstrap window for the landing page path.
  // Returning a loading state here prevents a brief "not found" flash.
  if (isLandingPageRedirectTarget) {
    return (
      <SWRConfigProvider>
        <AuthGuard>
          <PrivatePage>
            <LoadStarship isFullContainer />
          </PrivatePage>
        </AuthGuard>
      </SWRConfigProvider>
    )
  }

  // No child route matched — show not-found within the private layout
  return (
    <SWRConfigProvider>
      <AuthGuard>
        <PrivatePage>
          <BannerNotFoundContent />
        </PrivatePage>
      </AuthGuard>
    </SWRConfigProvider>
  )
}
