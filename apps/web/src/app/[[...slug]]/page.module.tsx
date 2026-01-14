import { ClientOnly } from './client'

export function generateStaticParams() {
  // Ensure that the catch-all route includes the root path
  return [
    {
      slug: [
        '',
      ],
    },
  ]
}

export default function CatchAll() {
  return <ClientOnly />
}
