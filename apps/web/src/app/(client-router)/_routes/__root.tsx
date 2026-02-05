import { createRootRoute, Outlet, useMatches } from '@tanstack/react-router'
import ReachRouter from 'src/app/components/Router'
import { ContextProviders } from 'src/context'
import PrivatePage from 'src/router/templates/PrivatePage'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const matches = useMatches()

  // The root route (this file) is always present in matches[0].
  // If matches.length > 1, it means a child route was matched and will be rendered inside the Outlet.
  // More details:
  // useMatches hook: https://tanstack.com/router/latest/docs/framework/react/api/router/useMatchesHook
  // Outlet component: https://tanstack.com/router/latest/docs/framework/react/guide/outlets
  const hasMatchedChild = matches.length > 1

  if (hasMatchedChild) {
    return (
      <ContextProviders>
        <PrivatePage useLegacyNavigation={false}>
          <Outlet />
        </PrivatePage>
      </ContextProviders>
    )
  }

  // If no child route is matched, fall back to the legacy router and render its content
  // as a catch-all route.
  return <LegacyRouterWrapper />
}

function LegacyRouterWrapper() {
  return <ReachRouter />
}
