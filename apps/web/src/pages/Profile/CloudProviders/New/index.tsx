import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'
import { navigate } from '@reach/router'

import { useCloudProviders } from 'src/redux/cloud-providers'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'

import { Container, Steppers } from 'src/components/Forms'

import ProviderStep from 'src/pages/Profile/CloudProviders/New/ProviderStep'
import CredentialsStep from 'src/pages/Profile/CloudProviders/New/CredentialStep'

export enum CloudProviderValues {
  AWS = '2',
  DIGITAL_OCEAN = '3',
}

interface CloudProviderForm {
  provider_id: {
    label: string
    value: number
  }
  name: string
  key: string
  secret: string
}

const NewCLoudProvider = () => {
  const useFormMethods = useForm<CloudProviderForm>({ mode: 'onBlur' })
  const {
    addCredential,
    resetCredentialsError,
    resetCredentialsSuccess,
    credentials,
  } = useCloudProviders()
  const { notifySuccess } = useNotifications()

  const fieldList = Object.keys(useFormMethods.getValues())

  useFormError(
    credentials.error,
    useFormMethods.setError,
    fieldList,
    resetCredentialsError,
  )

  const steppersData = [
    {
      label: 'Cloud Provider',
      component: <ProviderStep />,
      validateFields: ['provider_id'],
    },
    {
      label: 'Credentials',
      component: <CredentialsStep />,
      validateFields: ['name', 'key'],
    },
  ]

  const onSubmit = (data: CloudProviderForm): void => {
    const createCloudProvider: SdkModels.CredentialCreate = {
      provider_id: data.provider_id.value,
      name: data.name,
      key: data.key,
      secret: data.secret,
    }

    addCredential(createCloudProvider)
  }

  const onCancel = () => {
    navigate('/profile/cloud-providers')
  }

  useEffect(() => {
    if (credentials.success !== null) {
      notifySuccess(credentials.success)
      resetCredentialsSuccess()
      navigate('/profile/cloud-providers/')
    }
  }, [credentials.success])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppersData}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabledConfirm={credentials.loading}
          error={credentials.error}
          submitting={credentials.loading}
        />
      </FormProvider>
    </Container>
  )
}

export default NewCLoudProvider
