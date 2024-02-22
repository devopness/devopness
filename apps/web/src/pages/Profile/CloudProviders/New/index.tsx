import React, { useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { CredentialStepFormData } from './CredentialStep'
import type { ProviderStepFormData } from './ProviderStep'
import { useStaticData } from 'src/app/redux/static-data'
import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { CredentialStep } from 'src/pages/Profile/CloudProviders/New/CredentialStep'
import type { CloudProviderOptions } from 'src/pages/Profile/CloudProviders/New/ProviderStep'
import ProviderStep from 'src/pages/Profile/CloudProviders/New/ProviderStep'
import { useCloudProviders } from 'src/redux/cloud-providers'

type NewCloudProviderFormData = ProviderStepFormData & CredentialStepFormData

function NewCloudProvider() {
  const useFormMethods = useForm<NewCloudProviderFormData>({ mode: 'onBlur' })
  const { location, navigate } = useLocation()
  const {
    fetchCloudProviders,
    staticData: { cloudProviders, loading },
  } = useStaticData()

  const { addCredential, resetOpenedCredentialSuccess, openedCredential } =
    useCloudProviders()
  const { notifySuccess } = useNotifications()

  useEffect(() => {
    fetchCloudProviders()
  }, [])

  const providerCode = useFormMethods.getValues('cloud_provider_code')?.value
  const validCloudProviders =
    cloudProviders.providers?.filter(
      ({ cloud_services, settings }) =>
        !!cloud_services?.length && !!settings?.credential?.length
    ) ?? []
  const credentials =
    validCloudProviders.find((provider) => provider?.code === providerCode)
      ?.settings?.credential || []
  const credentialsKeys: string[] = credentials?.map(({ name }) => name) || []
  const cloudProvidersOptions: CloudProviderOptions[] = validCloudProviders.map(
    ({ code, name }) => ({
      value: code,
      label: name,
      icon: code,
    })
  )
  const steppersData: StepperDataProps<NewCloudProviderFormData>[] = [
    {
      label: 'Cloud Provider',
      component: (
        <ProviderStep
          cloudProviders={cloudProvidersOptions}
          loadingProviders={loading}
        />
      ),
      validateFields: [
        'cloud_provider_code',
      ],
    },
    {
      label: 'Credentials',
      component: <CredentialStep credentials={credentials} />,
      validateFields: [
        'name',
        ...credentialsKeys,
      ],
    },
  ]

  const onSubmit = (data: NewCloudProviderFormData): void => {
    const { cloud_provider_code, name, ...credentialsData } = data
    const credentials = {
      credential: credentialsData,
    } as SdkModels.CredentialSetting
    const createCloudProvider: SdkModels.CredentialCloudProviderCreate = {
      name,
      settings: {
        credential: credentials.credential,
      },
    }
    addCredential(data.cloud_provider_code.value, createCloudProvider)
  }

  const onCancel = () => {
    if (location.state?.previous_pathname) {
      navigate(location.state.previous_pathname)
    } else {
      navigate('/profile/cloud-providers')
    }
  }

  useEffect(() => {
    if (openedCredential.success !== null) {
      Analytics.trackActionEvent('Resource Operation', {
        operation: 'create',
        name: 'cloud-provider',
        provider_name: openedCredential.data?.cloud_provider?.name,
        id: openedCredential.id,
      })
      notifySuccess(openedCredential.success)
      resetOpenedCredentialSuccess()

      if (location.state?.previous_pathname) {
        navigate(location.state.previous_pathname)
      } else {
        navigate('/profile/cloud-providers')
      }
    }
  }, [
    openedCredential.success,
  ])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppersData}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabledConfirm={openedCredential.loading}
          error={openedCredential.error}
          submitting={openedCredential.loading}
        />
      </FormProvider>
    </Container>
  )
}

export { NewCloudProvider }
