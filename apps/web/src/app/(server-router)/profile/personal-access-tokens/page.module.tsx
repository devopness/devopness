import { Suspense } from 'react'
import type { Metadata } from 'next'
import LoadStarship from 'src/app/_components/LoadStarship'

import { PersonalAccessTokensSummary } from './Summary'

export const metadata: Metadata = {
  title: 'Personal Access Tokens - Devopness',
  description: 'Manage your personal access tokens on Devopness.',
}

export default function PersonalAccessTokensPage() {
  return (
    <Suspense fallback={<LoadStarship />}>
      <PersonalAccessTokensSummary />
    </Suspense>
  )
}
