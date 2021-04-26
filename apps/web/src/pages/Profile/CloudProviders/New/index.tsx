import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'

import { useCloudProviders } from 'src/redux/cloud-providers'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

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

const NewCloudProvider = () => {
  const useFormMethods = useForm<CloudProviderForm>({ mode: 'onBlur' })
  const { location, navigate } = useLocation()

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
