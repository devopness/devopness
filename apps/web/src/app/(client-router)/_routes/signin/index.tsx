import { createFileRoute } from '@tanstack/react-router'

import Login from './-components/Signin'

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
    return <Login />
  },
  head: () => headMetadata,
})
