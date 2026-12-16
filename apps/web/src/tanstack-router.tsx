import { createRouter } from '@tanstack/react-router'
import { routeTree } from 'src/routes/-routeTree.gen'
import { BannerNotFoundContent as BannerNotFound } from 'src/components/Banners/BannerNotFound'

/**
 * We instantiate and export the `router` as a singleton in a dedicated file
 * to avoid circular dependencies. Since `navigateTo` and programmatic navigation
 * are often imported inside generic React hooks or functions deeply nested in the app,
 * this allows importing `router` directly where the TanStack `useNavigate` hook cannot be used.
 */
export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultNotFoundComponent: () => <BannerNotFound />,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
