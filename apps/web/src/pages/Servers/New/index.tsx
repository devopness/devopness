import React, { useEffect, useState, useMemo } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'

import { useServers } from 'src/redux/servers'
import { useEnvironments } from 'src/redux/environments'
import { useCloudProviders } from 'src/redux/cloud-providers'

import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

import OriginStep from './OriginStep'
import SpecificationsStep2 from './SpecificationsStep2'
import SpecificationsStep3 from './SpecificationsStep3'
import ReviewStep from './ReviewStep'
import { awsStepDetails, digitalOceanStepDetails, gcpStepDetails } from './Forms/ProviderForm'
import { selfHostedStepDetails } from './Forms/SelfHostedForm'

import { StepDetails, ProvidersAcronym, CreateServerProps } from './New.types'

const makeServerCreateDataForSelfHosted = (
  formData: CreateServerProps,
  environmentId: number
): SdkModels.ServerCreate => ({
  hostname: formData.hostname,
  ip_address: formData.ip_address,
  ssh_port: formData.ssh_port,
  blueprint: {
    services: [{ name: SdkModels.ServiceName.Supervisor }],
    validate_web_public_access: false,
  },
  environments: [{ id: environmentId }],
  provision_settings: {
    self_hosted: true,
  },
})

const makeServerCreateDataForDigitalOcean = (
  formData: CreateServerProps,
  environmentId: number
): SdkModels.ServerCreate => ({
  hostname: formData.hostname,
  blueprint: {
    validate_web_public_access: false,
  },
  environments: [{ id: environmentId }],
  provision_settings: {
    self_hosted: false,
    credential_id: formData.credential_id.value as number,
    cloud_service: {
      name: formData.cloud_service.value as SdkModels.ServerCloudServiceName,
      settings: {
        storage_size: 0,
        instance_type: formData.instance.value,
        region: formData.region.value,
        os: {
          name: 'ubuntu',
          version: '18',
        },
      },
    },
  },
})

const makeServerCreateDataForAWS = (
  formData: CreateServerProps,
  environmentId: number
): SdkModels.ServerCreate => ({
  hostname: formData.hostname,
  blueprint: {
    validate_web_public_access: false,
  },
  environments: [{ id: environmentId }],
  provision_settings: {
    self_hosted: false,
    credential_id: formData.credential_id.value as number,
    cloud_service: {
      name: formData.cloud_service.value as SdkModels.ServerCloudServiceName,
      settings: {
        storage_size: formData.storage_size,
        instance_type: formData.instance.value,
        region: formData.region.value,
        os: {
          name: 'ubuntu',
          version: '18',
        },
      },
    },
  },
})

const AddServer = () => {
  const [provider, setProvider] = useState<ProvidersAcronym | undefined>()

  const { navigate } = useLocation()

  const { credentials } = useCloudProviders()
  const { openedEnvironment } = useEnvironments()
  const {
    openedServer,
    addServerToProject,
    resetOpenedServerError,
    resetOpenedServerData,
  } = useServers()

  const useFormMethods = useForm<CreateServerProps>({ mode: 'onBlur' })
  const fieldList = Object.keys(useFormMethods.getValues())

  useFormError(
    openedServer.error,
    useFormMethods.setError,
    fieldList,
    resetOpenedServerError
  )

  const handleChangeProvider = (provider: ProvidersAcronym) => {
    setProvider(provider)
  }

  const getSelectedProviderAcronym = (credentialId: number) => {
    if (Array.isArray(credentials.data)) {
      const selectedCredential = credentials.data.find(
        (credential) => credential.id === credentialId
      )

      if (selectedCredential && selectedCredential.provider) {
        return selectedCredential.provider.code as ProvidersAcronym
      }
    }
  }

  const makeServerCreateData = (
    formData: CreateServerProps,
    environmentId: number
  ): SdkModels.ServerCreate | undefined => {
    if (provider === ProvidersAcronym.SELF_HOSTED) {
      return makeServerCreateDataForSelfHosted(formData, environmentId)
    }

    const selectedProvider = getSelectedProviderAcronym(
      formData.credential_id.value
    )

    if (selectedProvider === ProvidersAcronym.DIGITAL_OCEAN) {
      return makeServerCreateDataForDigitalOcean(formData, environmentId)
    }

    if (selectedProvider === ProvidersAcronym.AWS) {
      return makeServerCreateDataForAWS(formData, environmentId)
    }
  }

  const onSubmit = (formData: CreateServerProps): void => {
    if (openedEnvironment.data !== null) {
      const environmentId = openedEnvironment.data.id

      const serverCreateData = makeServerCreateData(formData, environmentId)

      if (serverCreateData) {
        addServerToProject(serverCreateData)
      }
    }
  }

  const onCancel = () => {
    navigate('../')
  }

  const handleRedirectAfterSuccess = () => {
    const { SELF_HOSTED, AWS, DIGITAL_OCEAN } = ProvidersAcronym

    const isSelfHosted = provider === SELF_HOSTED
    const isProviders = provider === AWS || provider === DIGITAL_OCEAN
    if (openedServer.data && isSelfHosted) {
      navigate(`../${openedServer.data.id}/setup/`)
    } else if (openedServer.actionId && isProviders) {
      navigate(`/actions/${openedServer.actionId}/`)
    }
  }

  const specificationsStepDetails: StepDetails = useMemo(() => {
    if (provider === ProvidersAcronym.SELF_HOSTED) {
      return selfHostedStepDetails
    } else if (provider === ProvidersAcronym.AWS) {
      return awsStepDetails
    } else if (provider === ProvidersAcronym.GCP) {
      return gcpStepDetails
    } else if (provider === ProvidersAcronym.DIGITAL_OCEAN) {
      return digitalOceanStepDetails
    }

    return {
      label: 'Cloud provider',
      validateFields: [],
    }
  }, [provider])

  useEffect(() => {
    if (openedServer.success) {
      handleRedirectAfterSuccess()
      resetOpenedServerData()
    }
  }, [openedServer.success, openedServer.actionId, openedServer.data, provider])

  const steppers: StepperDataProps<CreateServerProps>[] = [
    {
      label: 'Origin',
      component: (
        <OriginStep key="origin_step" onChangeProvider={handleChangeProvider} />
      ),
      validateFields: ['provision_settings', 'credential_id'],
    },
    {
      label: specificationsStepDetails.label,
      component: <SpecificationsStep2 provider={provider!} />,
      validateFields: specificationsStepDetails.validateFields,
    },
    {
      label: 'Server OS',
      component: <SpecificationsStep3 provider={provider!} />,
      validateFields: ['os', 'servername', 'hostname'],
    },
    {
      label: 'Review',
      component: <ReviewStep provider={provider!} />,
      validateFields: [],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<CreateServerProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={openedServer.loading}
          error={openedServer.error}
          success={openedServer.success}
        />
      </FormProvider>
    </Container>
  )
}

export default AddServer
