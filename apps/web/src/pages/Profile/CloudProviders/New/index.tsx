import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'

import { useCloudProviders } from 'src/redux/cloud-providers'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

import { Container, Steppers } from 'src/components/Forms'

import ProviderStep, { CloudProviderOptions } from 'src/pages/Profile/CloudProviders/New/ProviderStep'
import CredentialsStep from 'src/pages/Profile/CloudProviders/New/CredentialStep'
import { useStaticData } from 'src/app/redux/static-data'

interface CloudProviderForm {
  provider_name: {
    label: string
    value: string
  }
  access_key: string
  name: string
  secret: string
}

const NewCloudProvider = () => {
  const useFormMethods = useForm<CloudProviderForm>({ mode: 'onBlur' })
  const { location, navigate } = useLocation()
  const { fetchServerOptions, staticData: { servers } } = useStaticData()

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

  const providerName = useFormMethods.getValues('provider_name')?.value
  const validCloudProviders = servers.providers?.filter(({ cloud_services }) => !!cloud_services.length) || []
  const settings = validCloudProviders.find(provider => provider.value === providerName)?.settings || []
  const settingKeys: string[] = settings?.map(({ name }) => name) || []
  const cloudProvidersOptions: CloudProviderOptions[] = validCloudProviders.map(({
    value,
    human_readable
  }) => ({
    value,
    label: human_readable
  }))
  const steppersData = [
    {
      label: 'Cloud Provider',
      component: <ProviderStep cloudProviders={cloudProvidersOptions} />,
      validateFields: ['provider_name'],
    },
    {
      label: 'Credentials',
      component: <CredentialsStep settings={settings} />,
      validateFields: ['name', ...settingKeys],
    },
  ]

  const onSubmit = (data: CloudProviderForm): void => {
    const createCloudProvider: SdkModels.CredentialCreate = {
      provider_name: data.provider_name.value,
      name: data.name,
      access_key: data.access_key,
      secret: data.secret,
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
