import React, { useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { useStaticData } from 'src/app/redux/static-data'
import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import CredentialsStep from 'src/pages/Profile/CloudProviders/New/CredentialStep'
import type { CloudProviderOptions } from 'src/pages/Profile/CloudProviders/New/ProviderStep'
import ProviderStep from 'src/pages/Profile/CloudProviders/New/ProviderStep'
import { useCloudProviders } from 'src/redux/cloud-providers'

interface CloudProviderForm {
  provider_code: {
    label: string
    value: string
  }
  name: string
}

function NewCloudProvider() {
  const useFormMethods = useForm<CloudProviderForm>({ mode: 'onBlur' })
  const { location, navigate } = useLocation()
  const {
    fetchCloudProviders,
    staticData: { cloudProviders, loading },
  } = useStaticData()

  const {
    addCredential,
    resetOpenedCredentialError,
    resetOpenedCredentialSuccess,
    openedCredential,
  } = useCloudProviders()
  const { notifySuccess } = useNotifications()

  const fieldList = Object.keys(useFormMethods.getValues())

  useFormError(
    openedCredential.error,
    useFormMethods.setError,
    fieldList,
    resetOpenedCredentialError
  )

  useEffect(() => {
    fetchCloudProviders()
  }, [])

  const providerCode = useFormMethods.getValues('provider_code')?.value
  const validCloudProviders =
    cloudProviders.providers?.filter(
      ({ cloud_services }) => !!cloud_services?.length
    ) || []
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
  const steppersData: StepperDataProps<CloudProviderForm>[] = [
    {
      label: 'Cloud Provider',
      component: (
        <ProviderStep
          cloudProviders={cloudProvidersOptions}
          loadingProviders={loading}
        />
      ),
      validateFields: [
        'provider_code',
      ],
    },
    {
      label: 'Credentials',
      component: <CredentialsStep credentials={credentials} />,
      validateFields: [
        'name',
        ...credentialsKeys,
      ],
    },
  ]

  const onSubmit = (data: CloudProviderForm): void => {
    const { provider_code, name, ...credentialsData } = data
    const credentials = {
      credential: credentialsData,
    } as SdkModels.CredentialSetting
    const createCloudProvider: SdkModels.CredentialCloudProviderCreate = {
      name: data.name,
      settings: {
        credential: credentials.credential,
      },
    }
    addCredential(data.provider_code.value, createCloudProvider)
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

export default NewCloudProvider
