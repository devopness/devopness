import { Suspense } from 'react'
import type { Metadata } from 'next'
import LoadingForm from 'src/components/Forms/Loading'

import { NewTokenForm } from './AddNewTokenForm'

export const metadata: Metadata = {
  title: 'Add New Personal Access Tokens - Devopness',
  description: 'Create a new personal access token on Devopness.',
}

export default function AddNewPersonalAccessTokensPage() {
  return (
    <Suspense fallback={<LoadingForm />}>
      <NewTokenForm />
    </Suspense>
  )
}
