import { useEffect, useMemo, useState } from 'react'
import { PageLoader } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { ErrorBanner } from 'src/components/ErrorBanner'
import { getAssetURLFor } from 'src/helpers/assets'
import { useCredential } from 'src/services/hooks/credentials'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

const GIF_SPACESHIP = getAssetURLFor('images/devopness_spaceship.gif')

type SourceProviderError =
  | 'missing_params'
  | 'provider_error'
  | 'request_failed'
  | null

const ERROR_MESSAGES: Record<
  NonNullable<SourceProviderError>,
  { title: string; description: string }
> = {
  missing_params: {
    title: 'Missing authorization parameters',
    description:
      'This page is an OAuth callback endpoint and requires valid query parameters (provider, code, project_id, environment_id). Please start the credential creation flow from the Credentials page.',
  },
  provider_error: {
    title: 'Source provider authorization failed',
    description:
      'The source provider denied the authorization request or returned an error. Please go back to the Credentials page and try again.',
  },
  request_failed: {
    title: 'Failed to create credential',
    description:
      'An error occurred while creating the source provider credential. Please go back to the Credentials page and try again.',
  },
}

/**
 * Handles the OAuth callback from source providers (GitHub, GitLab, Bitbucket, etc.).
 * Reads query params (provider, code, project_id, environment_id) from the redirect URL,
 * creates the credential via API, and navigates to the credential details page on success.
 *
 * NOTE: This route and `/oauth/authorize` both deal with OAuth flows but serve opposite
 * directions and should NOT be merged:
 *
 * - THIS route (`/profile/source-providers/add`) is an **inbound OAuth callback** —
 *   Devopness receives an authorization code FROM an external provider (GitHub, GitLab, etc.)
 *   to create a source credential. No user interaction — auto-processes and redirects.
 *
 * - `/oauth/authorize` is an **outbound OAuth consent screen** — a third-party client
 *   (e.g., Devopness MCP server in AI code editors) asks the user to grant access TO their
 *   Devopness account. Shows a consent form requiring explicit user confirmation.
 */
function SourceProviderForm() {
  const navigate = useNavigate()
  const query: URLSearchParams = new URLSearchParams(window.location.search)
  const projectId = query.get('project_id') || ''
  const environmentId = query.get('environment_id') || ''

  const { create: addEnvironmentCredential, isMutating: isCreating } =
    useCredential(null)

  const [
    error,
    setError,
  ] = useState<SourceProviderError>(null)

  const [
    errorDetail,
    setErrorDetail,
  ] = useState<string | undefined>(undefined)

  const pathToCredentials = useMemo(
    () =>
      projectId && environmentId
        ? `/projects/${projectId}/environments/${environmentId}/credentials`
        : null,
    [
      projectId,
      environmentId,
    ]
  )

  useEffect(() => {
    if (query.has('error')) {
      setErrorDetail(query.get('error') ?? undefined)
      setError('provider_error')
      return
    }

    const provider = query.get('provider') || ''
    const code = query.get('code') || ''

    if (!provider || !code || !projectId || !environmentId) {
      setError('missing_params')
      return
    }

    if (isCreating) return

    addEnvironmentCredential(
      {
        environmentId: int(environmentId),
        // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
        provider_code: provider,
        name: provider,
        // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
        provider_type: 'source_provider',
        active: true,
        settings: {
          credential: {
            callback_code: code,
          },
        },
      },
      ({ data }) => {
        navigate({
          to: `${pathToCredentials}/${data.id}`,
        })
      },
      (apiError) => {
        const formattedErrorsMessage = isDefined(apiError.errors)
          ? Object.entries(apiError.errors)
              .map(
                ([
                  key,
                  errors,
                ]) => `${key}: ${errors.join(', ')}`
              )
              .join('')
          : ''
        setErrorDetail(
          formattedErrorsMessage
            ? `${apiError.message}: ${formattedErrorsMessage}`
            : apiError.message
        )
        setError('request_failed')
      }
    )
  }, [])

  if (error) {
    const { title, description } = ERROR_MESSAGES[error]

    return (
      <ErrorBanner
        title={title}
        description={description}
        errorDetail={errorDetail}
        action={
          pathToCredentials
            ? { label: 'Go to Credentials', href: pathToCredentials }
            : undefined
        }
      />
    )
  }

  return <PageLoader imageSrc={GIF_SPACESHIP} />
}

export { SourceProviderForm }
