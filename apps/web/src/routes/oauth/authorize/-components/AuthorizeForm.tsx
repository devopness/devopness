import { useEffect, useMemo, useState } from 'react'
import { useAuth } from 'src/services/clerk/auth'

import { StatusBanner } from './StatusBanner'

type AuthorizeError =
  | 'missing_params'
  | 'invalid_params'
  | 'incomplete_params'
  | 'auth_failed'
  | 'request_failed'
  | null

const ERROR_MESSAGES: Record<
  NonNullable<AuthorizeError>,
  { title: string; description: string }
> = {
  missing_params: {
    title: 'No app is asking for access',
    description:
      'This page opens from an app that wants to connect to your Devopness account, and the link you used did not include its request. Open the link from that app and try again.',
  },
  invalid_params: {
    title: 'We could not read this request',
    description:
      'The link from the app is damaged, so Devopness cannot tell which app is asking. Go back to the app and try again.',
  },
  incomplete_params: {
    title: 'This request is missing details',
    description:
      'The app did not say who it is or where to send you back, so Devopness cannot ask for your approval. Go back to the app and try again.',
  },
  auth_failed: {
    title: 'We could not confirm your sign-in',
    description:
      'Nothing was approved. Reload the page, and sign out and back in if it keeps happening.',
  },
  request_failed: {
    title: 'We could not finish approving access',
    description:
      'Nothing was approved. Try again, or go back to the app and start over; if it keeps failing, contact support.',
  },
}

const DEVOPNESS_URL_API = import.meta.env.VITE_DEVOPNESS_URL_API

const DEVOPNESS_WEB_APP_HOMEPAGE = import.meta.env
  .VITE_DEVOPNESS_WEB_APP_HOMEPAGE

// The API starts the OAuth flow at /oauth/authorize, this web screen collects consent,
// and the confirm step finishes the flow on /oauth/authorize/confirm.
const DEVOPNESS_URL_API_OAUTH_AUTHORIZE = `${DEVOPNESS_URL_API}/oauth/authorize/confirm`

/**
 * Handles the outbound OAuth consent screen — a third-party client (e.g., Devopness MCP
 * server in AI code editors) asks the user to grant access TO their Devopness account.
 * Shows a consent form requiring explicit user confirmation, then redirects back to the
 * client with an authorization code.
 *
 * NOTE: This route and `/profile/source-providers/add` both deal with OAuth flows but serve
 * opposite directions and should NOT be merged:
 *
 * - THIS route (`/oauth/authorize`) is an **outbound OAuth consent screen** — a third-party
 *   client asks the user to grant access TO their Devopness account. Shows a consent form
 *   requiring explicit user confirmation.
 *
 * - `/profile/source-providers/add` is an **inbound OAuth callback** — Devopness receives
 *   an authorization code FROM an external provider (GitHub, GitLab, etc.) to create a
 *   source credential. No user interaction — auto-processes and redirects.
 */
function AuthorizeForm() {
  const { token, getToken } = useAuth()

  const [error, setError] = useState<AuthorizeError>(null)

  const [errorDetail, setErrorDetail] = useState<string | undefined>(undefined)

  const [isLoading, setIsLoading] = useState<boolean>(false)

  const [params, setParams] = useState<Record<string, string> | null>(null)

  const searchParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  )

  useEffect(() => {
    const nextEncoded = searchParams.get('next')

    if (!nextEncoded) {
      setError('missing_params')
      return
    }

    try {
      const decoded = atob(nextEncoded)
      const json = JSON.parse(decoded)

      if (
        typeof json.redirect_uri !== 'string' ||
        typeof json.client_name !== 'string' ||
        !json.redirect_uri.trim() ||
        !json.client_name.trim()
      ) {
        setError('incomplete_params')
        return
      }

      new URL(json.redirect_uri)

      setParams({
        redirect_uri: json.redirect_uri,
        client_name: json.client_name,
        ...(typeof json.state === 'string' ? { state: json.state } : {}),
      })
    } catch (err: unknown) {
      setErrorDetail(err instanceof Error ? err.message : String(err))
      setError('invalid_params')
    }
  }, [searchParams])

  const onCancel = () => {
    if (!params?.redirect_uri) {
      return
    }
    const uri = new URL(params.redirect_uri)
    uri.searchParams.set('error', 'access_denied')
    if (params.state) uri.searchParams.set('state', params.state)
    window.location.href = uri.toString()
  }

  const onSubmit = async () => {
    if (!params) return

    try {
      setIsLoading(true)
      let currentToken: string | null = token

      // In case the token is not yet set in the devopnessApi service,
      // try to get it the auth source again
      if (!currentToken) {
        currentToken = await getToken()
      }

      if (!currentToken) {
        setError('auth_failed')
        return
      }

      const url = new URL(DEVOPNESS_URL_API_OAUTH_AUTHORIZE)
      Object.entries(params).forEach(([key, value]) =>
        url.searchParams.append(key, value)
      )

      // TODO: refactor to invoke this endpoint using Devopness SDK-JS,
      // once the API expose this endpoints in the OpenAPI spec
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${currentToken}`,
        },
      })

      if (!response.ok) {
        const body = await response.json().catch(() => null)
        setErrorDetail(
          body?.message ??
            body?.error ??
            `HTTP ${response.status} ${response.statusText}`
        )
        setError('request_failed')
        return
      }

      const data = await response.json()
      if (data.error) {
        setErrorDetail(data.message ?? data.error)
        setError('request_failed')
        return
      }

      if (!data.redirect_uri) {
        setErrorDetail('The server response did not include a redirect URI.')
        setError('request_failed')
        return
      }

      window.location.href = data.redirect_uri
    } catch (err: unknown) {
      setErrorDetail(err instanceof Error ? err.message : String(err))
      setError('request_failed')
    } finally {
      setIsLoading(false)
    }
  }

  if (error) {
    const { title, description } = ERROR_MESSAGES[error]
    const canRetry = error === 'request_failed' || error === 'auth_failed'
    const primaryAction =
      error === 'auth_failed'
        ? {
            label: 'Reload page',
            onClick: () => window.location.reload(),
          }
        : canRetry
          ? {
              label: 'Try again',
              onClick: () => {
                setError(null)
                setErrorDetail(undefined)
              },
            }
          : {
              label: 'Go to Devopness',
              onClick: () => window.location.assign(DEVOPNESS_WEB_APP_HOMEPAGE),
            }

    return (
      <StatusBanner
        tone="error"
        icon="error"
        title={title}
        description={description}
        detail={error === 'request_failed' ? errorDetail : undefined}
        primaryAction={primaryAction}
        secondaryAction={
          canRetry && params
            ? {
                label: `Return to ${params.client_name}`,
                onClick: onCancel,
              }
            : undefined
        }
      />
    )
  }

  if (!params) {
    return null
  }

  return (
    <StatusBanner
      tone="info"
      icon="key"
      title={`Allow ${params.client_name} to access your Devopness account?`}
      description={`Approving gives ${params.client_name} full access to your account: it can provision resources, deploy apps and run CI/CD tasks as you.`}
      facts={[
        ['App', params.client_name],
        ['Returns you to', new URL(params.redirect_uri).host],
      ]}
      primaryAction={{
        label: 'Approve',
        onClick: onSubmit,
        loading: isLoading,
      }}
      secondaryAction={{ label: 'Deny', onClick: onCancel }}
    />
  )
}

export { AuthorizeForm }
