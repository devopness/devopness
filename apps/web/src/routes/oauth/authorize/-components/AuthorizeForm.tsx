import { useEffect, useMemo, useState } from 'react'
import {
  ErrorBanner,
  Container,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { useAuth } from 'src/services/clerk/auth'

import { RedirectStep } from './RedirectStep'

type OauthAuthorizeFormData = {}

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
      'This page requires a valid authorization request. The required "next" query parameter was not provided in the URL. Please ensure you are accessing this page through an OAuth client application.',
  },
  invalid_params: {
    title: 'Invalid authorization request',
    description:
      'The authorization parameters could not be decoded. The "next" query parameter contains malformed data. Please go back to the application that sent you here and try again.',
  },
  incomplete_params: {
    title: 'Incomplete authorization request',
    description:
      'The authorization request is missing required fields (redirect_uri, client_name). Please go back to the application that sent you here and try again.',
  },
  auth_failed: {
    title: 'Authentication failed',
    description:
      'Could not authenticate your session. Please reload the page to try again. If the problem persists, sign out and sign back in.',
  },
  request_failed: {
    title: 'Authorization request failed',
    description:
      'The authorization server returned an error. Please go back to the application that sent you here and try again. If the problem persists, contact support.',
  },
}

const DEVOPNESS_URL_API = import.meta.env.VITE_DEVOPNESS_URL_API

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
  const { token } = useAuth()
  const useFormMethods = useForm<OauthAuthorizeFormData>({
    mode: 'onBlur',
  })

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

      if (!json.redirect_uri || !json.client_name) {
        setError('incomplete_params')
      }

      setParams(json)
    } catch (err: unknown) {
      setErrorDetail(err instanceof Error ? err.message : String(err))
      setError('invalid_params')
    }
  }, [searchParams])

  const steppersData: StepperDataProps[] = [
    {
      label: 'Authentication',
      component: <RedirectStep clientName={params?.client_name as string} />,
      validateFields: [],
    },
  ]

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
        currentToken = await useAuth().getToken()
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

    return (
      <ErrorBanner
        title={title}
        description={description}
        errorDetail={errorDetail}
      />
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppersData}
          onSubmit={onSubmit}
          onCancel={onCancel}
          error={null}
          submitting={isLoading}
        />
      </FormProvider>
    </Container>
  )
}

export { AuthorizeForm }
