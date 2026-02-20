import { createRouter } from '@tanstack/react-router'
import { BannerNotFoundContent as BannerNotFound } from 'src/router/templates/BannerNotFound'

import { routeTree } from './routeTree.gen'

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
