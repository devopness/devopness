import { createFileRoute } from '@tanstack/react-router'

import { OAuthCompletion } from './-components/OAuthCompletion'

export const Route = createFileRoute('/oauth/authorize/canceled')({
  component: () => <OAuthCompletion status="canceled" />,
  head: () => ({
    meta: [
      { title: 'Authorization canceled - Devopness' },
      {
        name: 'description',
        content: 'Devopness authorization was canceled.',
      },
    ],
  }),
})
