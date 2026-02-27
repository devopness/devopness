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

function AuthGuard({ children }: { children: ReactNode }) {
  const { isLogged, isLoaded } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  setRedirectPathCookie(location.href)

  useEffect(() => {
    if (isLoaded && !isLogged) {
      navigate({ to: '/signin' as any, replace: true })
    }
  }, [
    isLoaded,
    isLogged,
    navigate,
  ])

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
              <PrivatePage useLegacyNavigation={false}>
                <Outlet />
              </PrivatePage>
            </AuthGuard>
          </SWRConfigProvider>
        )}
      </>
    )
  }

  // Redirect root path to projects
  if (pathname === '/') {
    return (
      <Navigate
        to={'/projects' as any}
        replace
      />
    )
  }

  // No child route matched — show not-found within the private layout
  return (
    <SWRConfigProvider>
      <AuthGuard>
        <PrivatePage useLegacyNavigation={false}>
          <BannerNotFoundContent />
        </PrivatePage>
      </AuthGuard>
    </SWRConfigProvider>
  )
}
