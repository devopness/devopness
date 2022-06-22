import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'

import { useCloudProviders } from 'src/redux/cloud-providers'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

import { Container, Steppers } from 'src/components/Forms'

import ProviderStep, {
  CloudProviderOptions,
} from 'src/pages/Profile/CloudProviders/New/ProviderStep'
import CredentialsStep from 'src/pages/Profile/CloudProviders/New/CredentialStep'
import { useStaticData } from 'src/app/redux/static-data'
import { StepperDataProps } from 'src/components/Forms/Steppers'

interface CloudProviderForm {
  provider_code: {
    label: string
    value: string
  }
  name: string
}

const NewCloudProvider = () => {
  const useFormMethods = useForm<CloudProviderForm>({ mode: 'onBlur' })
  const { location, navigate } = useLocation()
  const {
    fetchServerOptions,
    staticData: { servers, loading },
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
    fetchServerOptions()
  }, [])

  const providerCode = useFormMethods.getValues('provider_code')?.value
  const validCloudProviders =
    servers.providers?.filter(
      ({ cloud_services }) => !!cloud_services.length
    ) || []
  const credentials =
    validCloudProviders.find((provider) => provider.value === providerCode)
      ?.settings.credential || []
  const credentialsKeys: string[] = credentials?.map(({ name }) => name) || []
  const cloudProvidersOptions: CloudProviderOptions[] = validCloudProviders.map(
    ({ value, human_readable }) => ({
      value,
      label: human_readable,
      icon: value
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
      validateFields: ['provider_code'],
    },
    {
      label: 'Credentials',
      component: <CredentialsStep credentials={credentials} />,
      validateFields: ['name', ...credentialsKeys],
    },
  ]

  const onSubmit = (data: CloudProviderForm): void => {
    const { provider_code, name, ...credentialsData } = data
    const credentials = {
      credential: credentialsData,
    } as SdkModels.CredentialSetting
    const createCloudProvider: SdkModels.CredentialCreate = {
      name: data.name,
      provider_code: data.provider_code.value,
      settings: {
        credential: credentials.credential,
      },
    }
    addCredential(createCloudProvider)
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
      notifySuccess(openedCredential.success)
      resetOpenedCredentialSuccess()
      if (location.state?.previous_pathname) {
        navigate(location.state.previous_pathname)
      } else {
        navigate('/profile/cloud-providers')
      }
    }
  }, [openedCredential.success])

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
