import { createFileRoute } from '@tanstack/react-router'

import { OAuthCompletion } from './-components/OAuthCompletion'

export const Route = createFileRoute('/oauth/authorize/completed')({
  component: () => <OAuthCompletion status="completed" />,
  head: () => ({
    meta: [
      { title: 'Authorization complete - Devopness' },
      {
        name: 'description',
        content: 'Devopness authorization completed successfully.',
      },
    ],
  }),
})
