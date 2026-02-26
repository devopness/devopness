/**
 * OAuth callback endpoint for source provider credentials (GitHub, GitLab, Bitbucket, etc.).
 * Users never navigate here directly — the OAuth provider redirects here with query params
 * (?provider=github&code=...&project_id=1&environment_id=1) after the user authorizes.
 * There is no index route for /profile/source-providers/ because source providers are not
 * a standalone resource — they are credential types managed under /credentials.
 */
import { createFileRoute } from '@tanstack/react-router'
import LoadingForm from 'src/components/Forms/Loading'
import { useAuth } from 'src/services/clerk/auth'

import { SourceProviderForm } from './-components/SourceProviderForm'

const headMetadata = {
  meta: [
    {
      title: 'Add Source Provider - Devopness',
      name: 'description',
      content: 'Add a source provider credential via OAuth callback.',
    },
  ],
}

export const Route = createFileRoute('/profile/source-providers/add/')({
  component: () => {
    const { isLoaded } = useAuth()

    if (!isLoaded) return <LoadingForm />

    return <SourceProviderForm />
  },
  head: () => headMetadata,
})
