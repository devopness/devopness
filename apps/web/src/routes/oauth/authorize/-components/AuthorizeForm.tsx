import { useNavigate } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { useAuth } from 'src/services/clerk/auth'
import { parseRedirectUri } from 'src/utils/oauthRedirectUri'

import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'

import { saveCompletion } from './completionStorage'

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
    title: 'Missing authorization parameters',
    description:
      'This link does not include the authorization request from the app. Go back to the app that sent you here and try again.',
  },
  invalid_params: {
    title: 'Invalid authorization request',
    description:
      'The authorization parameters could not be decoded. Go back to the app that sent you here and try again.',
  },
  incomplete_params: {
    title: 'Incomplete authorization request',
    description:
      'The request does not include the app name or the address to return to. Go back to the app that sent you here and try again.',
  },
  auth_failed: {
    title: 'Authentication failed',
    description:
      'Could not authenticate your session. Please reload the page to try again. If the problem persists, sign out and sign back in.',
  },
  request_failed: {
    title: 'Authorization request failed',
    description:
      'The authorization could not be completed, so nothing was authorized. Try again, or go back to the app and start over. If it keeps failing, contact support.',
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
 * Sends users through a Devopness-owned confirmation screen before handing the
 * authorization code back to the client, so the outcome is visible even when the
 * client has no screen of its own.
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
  const navigate = useNavigate()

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

      if (!parseRedirectUri(json.redirect_uri)) {
        setError('invalid_params')
        return
      }

      // A malformed payload would turn state into "[object Object]" on the
      // cancel or confirm URL, so keep it out when it is not a string.
      if (typeof json.state !== 'string') {
        delete json.state
      }

      // The confirm endpoint needs response_type/client_id/PKCE params that the
      // consent screen never displays; forwarding only displayed fields breaks
      // the OAuth flow.
      setParams(json)
    } catch (err: unknown) {
      setErrorDetail(err instanceof Error ? err.message : String(err))
      setError('invalid_params')
    }
  }, [searchParams])

  const showCompletion = (
    status: 'completed' | 'canceled',
    clientName: string,
    redirectUri: string
  ) => {
    saveCompletion({ clientName, redirectUri })
    // Replace the consent entry so Back from the client lands on the outcome
    // instead of showing the "Authorize application" form again.
    navigate({
      to:
        status === 'completed'
          ? '/oauth/authorize/completed'
          : '/oauth/authorize/canceled',
      replace: true,
    })
  }

  const onCancel = () => {
    if (!params?.redirect_uri) {
      return
    }

    const redirectUri = parseRedirectUri(params.redirect_uri)

    if (!redirectUri) {
      return
    }

    const uri = new URL(redirectUri)
    uri.searchParams.set('error', 'access_denied')
    if (params.state) uri.searchParams.set('state', params.state)
    showCompletion('canceled', params.client_name, uri.toString())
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

      const redirectUri = parseRedirectUri(data.redirect_uri)

      if (!redirectUri) {
        setErrorDetail(
          'The server response did not include a valid redirect URI.'
        )
        setError('request_failed')
        return
      }

      showCompletion('completed', params.client_name, redirectUri)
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
              label: 'Go home',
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
      title="Authorize application"
      details={[
        ['Name', params.client_name],
        ['Returns to', new URL(params.redirect_uri).host],
        ['Access', 'Full account: provisioning, deploying, CI/CD'],
      ]}
      primaryAction={{
        label: 'Confirm',
        onClick: onSubmit,
        loading: isLoading,
      }}
      secondaryAction={{ label: 'Cancel', onClick: onCancel }}
    />
  )
}

export { AuthorizeForm }
