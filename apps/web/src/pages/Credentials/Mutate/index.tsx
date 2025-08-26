import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCredential } from '@hooks/static'
import { useParams } from '@reach/router'

import type { CredentialStepFormData } from './CredentialStep'
import { CredentialStep } from './CredentialStep'
import type { ProviderStepFormData } from './ProviderStep'
import ProviderStep from './ProviderStep'
import { RedirectStep } from './RedirectStep'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useCredential } from 'src/services/hooks/credentials'
import {
  fetcher as fetchCredentialSettings,
  useCredentialSettings,
} from 'src/services/hooks/credentials/credentialSettings'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type MutateCredentialFormData = ProviderStepFormData & CredentialStepFormData
type Params = Pick<RouteParams, 'projectId' | 'environmentId' | 'credentialId'>

function MutateCredential() {
  const { triggerNotification } = useNotifications()
  const { location, navigate } = useLocation()
  const useFormMethods = useForm<MutateCredentialFormData>({
    mode: 'onBlur',
  })
  const credentialType = useFormMethods.watch('provider_type')
  const isSourceCredential = credentialType === 'source_provider'
  const params = useParams<Params>()
  const credentialId = int(params.credentialId)
  const isEditRoute = isDefined(params.credentialId)
  const {
    data: credential,
    create,
    update,
    isMutating,
    isLoading: isLoadingCredential,
  } = useCredential(credentialId, {
    onSuccess: ({ data }) => {
      if (!isDefined(data) || useFormMethods.formState.isDirty) return

      useFormMethods.reset({
        name: data.name,
        provider_type: data.provider_type,
        provider: {
          value: data.provider.code,
          label: data.provider.code_human_readable,
          icon: data.provider.code,
        },
      })
    },
  })
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const {
    data: staticCredentialData,
    isLoading: isLoadingStaticCredentialData,
  } = useStaticCredential()
  const providerOptions = (staticCredentialData?.supported_providers
    .filter(({ code }) => code !== SdkModels.StaticCloudProviderCode.SelfHosted)
    .map(({ name, code, type }) => ({
      value: code,
      label: name,
      icon: code,
      credential_type: type,
      // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
    })) ?? []) satisfies React.ComponentPropsWithoutRef<
    typeof ProviderStep
  >['providers']

  const providerCode = useFormMethods.watch('provider')?.value
  const { data: credentialSettings } = useCredentialSettings({
    environmentId: int(params.environmentId),
    provider: providerCode,
  })
  const credentialFields =
    credentialSettings?.settings.input_settings.map(({ name }) => name) ?? []

  const isLoadingStaticData = isLoadingStaticCredentialData
  const isLoading = (isEditRoute && isLoadingCredential) || isLoadingStaticData

  React.useEffect(() => {
    if (!isDefined(credential) || useFormMethods.formState.isDirty) return

    useFormMethods.reset({
      name: credential.name,
      provider_type: credential.provider_type,
      provider: {
        value: credential.provider.code,
        label: credential.provider.code_human_readable,
        icon: credential.provider.code,
      },
    })
  }, [
    credential,
  ])

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const steppersData: StepperDataProps<MutateCredentialFormData>[] = [
    {
      label: 'Provider',
      component: (
        <ProviderStep
          credential={credential}
          // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
          providers={providerOptions}
        />
      ),
      validateFields: [
        'provider',
      ],
    },
    isSourceCredential
      ? {
          label: 'Authentication',
          component: <RedirectStep />,
          validateFields: [],
        }
      : {
          label: 'Configuration',
          component: (
            <CredentialStep
              credential={credential}
              settings={credentialSettings?.settings.input_settings ?? []}
            />
          ),
          validateFields: [
            'name',
            ...credentialFields,
          ],
        },
  ]

  const onCancel = () => {
    const pathToRedirect =
      location.state?.previous_pathname ??
      joinPaths([
        location.pathname as `/projects/:id/environments/:id/credentials/${'add' | ':resourceId/edit'}`,
        '../',
      ])
    navigate(pathToRedirect)
  }

  const onSubmit: SubmitHandler<MutateCredentialFormData> = async (data) => {
    const environmentId = int(params.environmentId)
    if (!isDefined(environmentId)) return

    if (data.provider_type === 'source_provider') {
      const credentialSettings = await fetchCredentialSettings(
        environmentId,
        data.provider.value
      )
      const { connect_url } = credentialSettings.data.settings
      if (!isDefined(connect_url)) return

      navigate(connect_url)
      return
    }

    const { provider_type, provider, name, ...credential } =
      data as typeof data & SdkModels.CredentialInputSettings['credential']

    const mutate = isEditRoute ? update : create

    mutate(
      {
        id: credentialId,
        environmentId,
        active: true,
        name,
        // @ts-expect-error @see {@link https://devopness.atlassian.net/browse/DVN-16638 | DVN-16638}
        provider_type,
        provider_code: provider.value,
        settings: {
          credential,
        },
      },
      ({ data: response }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: isEditRoute ? 'update' : 'create',
          name: 'credential',
          provider_name: data.provider.value,
          id: data.name,
        })
        triggerNotification({
          resourceType: 'credential',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (isEditRoute) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/credentials/:credentialId/edit',
              '../',
            ])
          )
        }

        navigate(
          joinPaths(
            isDefined(response?.id)
              ? [
                  location.pathname as '/projects/:id/environments/:id/credentials/add',
                  '../',
                  String(response.id) as ':credentialId',
                ]
              : [
                  location.pathname as '/projects/:id/environments/:id/credentials/add',
                  '../',
                ]
          )
        )
      },
      (error) => {
        setFormError(error)
      }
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
          error={formError}
          submitting={isMutating}
        />
      </FormProvider>
    </Container>
  )
}

export { MutateCredential }
