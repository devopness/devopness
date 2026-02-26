import { createFileRoute } from '@tanstack/react-router'

import { Signup } from './-components/Signup'

const headMetadata = {
  meta: [
    {
      title: 'Sign Up - Devopness',
      name: 'description',
      content: 'Create your Devopness account.',
    },
  ],
}

export const Route = createFileRoute('/signup/')({
  component: () => {
    return <Signup />
  },
  head: () => headMetadata,
})
