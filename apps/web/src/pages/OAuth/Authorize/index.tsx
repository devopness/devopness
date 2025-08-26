import { useState, useEffect, useMemo } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { useLocation } from '@reach/router'

import { RedirectStep } from './RedirectStep'
import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { BannerErrorBoundary as NotFound } from 'src/router/templates/BannerErrorBoundary'
import { useAuth } from 'src/services/clerk/auth'

type OauthAuthorizeFormData = {}

const DEVOPNESS_URL_API = process.env.DEVOPNESS_URL_API
const DEVOPNESS_URL_API_OAUTH_AUTHORIZE = `${DEVOPNESS_URL_API}/oauth/authorize`

function Authorize() {
  const location = useLocation()
  const { token } = useAuth()
  const useFormMethods = useForm<OauthAuthorizeFormData>({
    mode: 'onBlur',
  })

  const [
    error,
    setError,
  ] = useState<boolean>(false)

  const [
    isLoading,
    setIsLoading,
  ] = useState<boolean>(false)

  const [
    params,
    setParams,
  ] = useState<Record<string, string> | null>(null)

  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [
      location,
    ]
  )

  useEffect(() => {
    const nextEncoded = searchParams.get('next')

    if (!nextEncoded) {
      setError(true)
      return
    }

    try {
      const decoded = atob(nextEncoded)
      const json = JSON.parse(decoded)

      if (!json.redirect_uri || !json.client_name) {
        setError(true)
      }

      setParams(json)
    } catch (err: any) {
      setError(true)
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
      if (!token) {
        setError(true)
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
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        setError(true)
        return
      }

      const data = await response.json()
      if (data.error) {
        setError(true)
        return
      }

      if (!data.redirect_uri) {
        setError(true)
        return
      }

      window.location.href = data.redirect_uri
    } catch (err: any) {
      setError(true)
    } finally {
      setIsLoading(false)
    }
  }

  if (error) {
    return <NotFound />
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

export { Authorize }
