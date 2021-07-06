import React, { useEffect, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'

import { useStaticData } from 'src/app/redux/static-data'
import { useServers } from 'src/redux/servers'
import { useEnvironments } from 'src/redux/environments'
import { useCloudProviders } from 'src/redux/cloud-providers'

import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

import OriginStep from './OriginStep'
import SpecificationsStep, {
  ProvidersAcronym,
  StepDetails,
} from './SpecificationsStep'

interface AddServerProps {
  credential_id: SelectOption<string | number>
  environment: SelectOption<number>
  hostname: string
  ip_address: string
  ssh_port: number
  validate_web_public_access: SelectOption<boolean>
  cloud_service: SelectOption<string>
  instance: SelectOption<string>
  region: SelectOption<string>
  self_hosted: boolean
  storage_size: number
}

interface ServerProps {
  projectId: string
  environmentId: string
}

interface SelectOption<T> {
  label: string
  value: T
}

const makeServerCreateDataForSelfHosted = (
  formData: AddServerProps,
  environmentId: number
): SdkModels.ServerCreate => ({
  hostname: formData.hostname,
  ip_address: formData.ip_address,
  ssh_port: formData.ssh_port,
  blueprint: {
    services: [{ name: SdkModels.ServiceName.Supervisor }],
    validate_web_public_access: formData.validate_web_public_access.value,
  },
  environments: [{ id: environmentId }],
  provision_settings: {
    self_hosted: true,
  },
})

const makeServerCreateDataForDigitalOcean = (
  formData: AddServerProps,
  environmentId: number
): SdkModels.ServerCreate => ({
  hostname: formData.hostname,
  blueprint: {
    validate_web_public_access: formData.validate_web_public_access.value,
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
  formData: AddServerProps,
  environmentId: number
): SdkModels.ServerCreate => ({
  hostname: formData.hostname,
  blueprint: {
    validate_web_public_access: formData.validate_web_public_access.value,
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

const AddServer = ({ projectId, environmentId }: ServerProps) => {
  const [selectedCredentialId, setSelectedCredentialId] = useState('')
  const [
    specificationsStepDetails,
    setSpecificationsStepDetails,
  ] = useState<StepDetails>({
    label: 'Specifications',
    validateFields: [],
  })
  const { navigate } = useLocation()

  const { credentials } = useCloudProviders()
  const { openedEnvironment } = useEnvironments()
  const {
    openedServer,
    addServerToProject,
    resetOpenedServerError,
    resetOpenedServerData,
  } = useServers()
  const { fetchServerOptions, staticData } = useStaticData()

  const useFormMethods = useForm<AddServerProps>({ mode: 'onBlur' })
  const fieldList = Object.keys(useFormMethods.getValues())

  useFormError(
    openedServer.error,
    useFormMethods.setError,
    fieldList,
    resetOpenedServerError
  )

  const handleCredentialIdChange = (credentialId: string) => {
    setSelectedCredentialId(credentialId)
  }

  const handleStepDetailsChange = (stepDetails: StepDetails) => {
    setSpecificationsStepDetails(stepDetails)
  }

  const getSelectedProviderAcronym = (
    credentialId: string
  ): ProvidersAcronym | undefined => {
    if (Array.isArray(credentials.data)) {
      const selectedCredential = credentials.data.find(
        (credential) => String(credential.id) === credentialId
      )

      if (selectedCredential && selectedCredential.provider) {
        return selectedCredential.provider.acronym as ProvidersAcronym
      }
    }
  }

  const makeServerCreateData = (
    formData: AddServerProps,
    environmentId: number
  ): SdkModels.ServerCreate | undefined => {
    if (formData.credential_id.value === ProvidersAcronym.SELF_HOSTED) {
      return makeServerCreateDataForSelfHosted(formData, environmentId)
    }

    const selectedProvider = getSelectedProviderAcronym(
      String(formData.credential_id.value)
    )

    if (selectedProvider === ProvidersAcronym.DIGITAL_OCEAN) {
      return makeServerCreateDataForDigitalOcean(formData, environmentId)
    }

    if (selectedProvider === ProvidersAcronym.AWS) {
      return makeServerCreateDataForAWS(formData, environmentId)
    }
  }

  const onSubmit = (formData: AddServerProps): void => {
    if (openedEnvironment.data !== null) {
      const environmentId = openedEnvironment.data.id

      const serverCreateData = makeServerCreateData(formData, environmentId)

      if (serverCreateData) {
        addServerToProject(serverCreateData)
      }
    }
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/servers/`)
  }

  useEffect(() => {
    fetchServerOptions()
  }, [])

  useEffect(() => {
    if (openedServer.success) {
      resetOpenedServerData()

      if (
        selectedCredentialId === ProvidersAcronym.SELF_HOSTED &&
        openedServer.data
      ) {
        navigate(
          `/projects/${projectId}/environments/${environmentId}/servers/${openedServer.data.id}/`
        )
      } else if (openedServer.actionId) {
        navigate(`/actions/${openedServer.actionId}/`)
      }
    }
  }, [openedServer.success, openedServer.actionId, openedServer.data])

  const steppers: StepperDataProps<AddServerProps>[] = [
    {
      label: 'Origin',
      component: (
        <OriginStep
          key="origin_step"
          onCredentialIdChange={handleCredentialIdChange}
        />
      ),
      validateFields: ['credential_id'],
    },
    {
      label: specificationsStepDetails.label,
      component: (
        <SpecificationsStep
          providers={staticData.servers.providers || []}
          onStepDetailsChange={handleStepDetailsChange}
        />
      ),
      validateFields: specificationsStepDetails.validateFields,
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<AddServerProps>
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
