'use client'

import { useEffect, useMemo, useState } from 'react'
import { getColor, getFont } from '@devopness/ui-react'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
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

const DEVOPNESS_URL_API = process.env.NEXT_PUBLIC_DEVOPNESS_URL_API
const DEVOPNESS_URL_API_OAUTH_AUTHORIZE = `${DEVOPNESS_URL_API}/oauth/authorize`

function AuthorizeErrorBanner({
  error,
  errorDetail,
}: {
  error: NonNullable<AuthorizeError>
  errorDetail?: string
}) {
  const { title, description } = ERROR_MESSAGES[error]

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: getFont('roboto'),
        color: getColor('blue.800'),
        fontSize: '1.25rem',
        lineHeight: '1.75rem',
        height: '100%',
        flex: '1',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
          gap: '1.875rem',
          maxWidth: '40rem',
        }}
      >
        <h1
          style={{
            margin: '0',
            fontSize: '1.875rem',
            lineHeight: '2.25rem',
            fontWeight: 500,
          }}
        >
          {title}
        </h1>
        <span>{description}</span>
        {errorDetail && (
          <span
            style={{
              fontSize: '0.875rem',
              color: getColor('blue.600'),
            }}
          >
            Details: {errorDetail}
          </span>
        )}
      </div>
    </div>
  )
}

function AuthorizeForm() {
  const { token } = useAuth()
  const useFormMethods = useForm<OauthAuthorizeFormData>({
    mode: 'onBlur',
  })

  const [
    error,
    setError,
  ] = useState<AuthorizeError>(null)

  const [
    errorDetail,
    setErrorDetail,
  ] = useState<string | undefined>(undefined)

  const [
    isLoading,
    setIsLoading,
  ] = useState<boolean>(false)

  const [
    params,
    setParams,
  ] = useState<Record<string, string> | null>(null)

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
  }, [
    searchParams,
  ])

  const steppersData: StepperDataProps<OauthAuthorizeFormData>[] = [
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
      Object.entries(params).forEach(
        ([
          key,
          value,
        ]) => url.searchParams.append(key, value)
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
    return (
      <AuthorizeErrorBanner
        error={error}
        errorDetail={errorDetail}
      />
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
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
