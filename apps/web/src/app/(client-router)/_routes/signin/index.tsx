import { createFileRoute } from '@tanstack/react-router'

import { Signin } from './-components/Signin'

const headMetadata = {
  meta: [
    {
      title: 'Sign In - Devopness',
      name: 'description',
      content: 'Sign in to your account.',
    },
  ],
}

export const Route = createFileRoute('/signin/')({
  component: () => {
    return <Signin />
  },
  head: () => headMetadata,
})
