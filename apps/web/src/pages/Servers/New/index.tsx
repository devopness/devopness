import React, { useEffect, useState, useMemo } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import {
  awsStepDetails,
  digitalOceanStepDetails,
  gcpStepDetails,
} from './Forms/ProviderForm'
import { selfHostedStepDetails } from './Forms/SelfHostedForm'
import type { StepDetails, CreateServerProps } from './New.types'
import { ProvidersAcronym } from './New.types'
import ProviderStep from './ProviderStep'
import ReviewStep from './ReviewStep'
import SpecificationsStep2 from './SpecificationsStep2'
import SpecificationsStep3 from './SpecificationsStep3'
import { useStaticData } from 'src/app/redux/static-data'
import type { OptionProps } from 'src/components/Forms'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import { useCloudProviders } from 'src/redux/cloud-providers'
import { useEnvironments } from 'src/redux/environments'
import { useServers } from 'src/redux/servers'

const makeServerCreateDataForSelfHosted = (
  formData: CreateServerProps
): SdkModels.ServerEnvironmentCreate => ({
  hostname: formData.hostname,
  ip_address: formData.ip_address,
  ssh_port: formData.ssh_port,
  max_parallel_actions:
    formData.maxParallelActions === ''
      ? undefined
      : Number(formData.maxParallelActions),
  blueprint: [],
  provision_input: {
    cloud_service_code: formData.cloud_service
      .value as SdkModels.ServerCloudServiceCode.SelfHostedCustom,
    settings: {
      os_version_code: formData.osVersion.value,
    },
  },
})
const makeServerCreateDataForCSP = (
  formData: CreateServerProps
): SdkModels.ServerEnvironmentCreate => ({
  hostname: formData.hostname,
  blueprint: [],
  max_parallel_actions:
    formData.maxParallelActions === ''
      ? undefined
      : Number(formData.maxParallelActions),
  provision_input: {
    credential_id: formData.credential_id.value as number,
    subnet_id: formData.subnet?.value?.id,
    cloud_service_code: formData.cloud_service
      .value as SdkModels.ServerCloudServiceCode,
    settings: {
      storage_size: formData.storage_size ?? 0,
      instance_type: formData.instance.value,
      region: formData.region.value,
      os_version_code: formData.osVersion.value,
    },
  },
})

interface AddServerPageProps {
  projectId: string
  environmentId: string
}

export default function AddServer({
  projectId,
  environmentId,
}: AddServerPageProps) {
  const [
    provider,
    setProvider,
  ] = useState<ProvidersAcronym | undefined>()

  const { navigate } = useLocation()

  const { credentials } = useCloudProviders()
  const { openedEnvironment } = useEnvironments()
  const {
    openedServer,
    addServerToProject,
    resetOpenedServerError,
    resetOpenedServerData,
  } = useServers()
  const {
    fetchCloudProviders,
    staticData: { cloudProviders, loading: loadingProviders },
  } = useStaticData()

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

      if (selectedCredential && selectedCredential.cloud_provider) {
        return selectedCredential.cloud_provider.code as ProvidersAcronym
      }
    }
  }

  const makeServerCreateData = (
    formData: CreateServerProps
  ): SdkModels.ServerEnvironmentCreate | undefined => {
    if (provider === ProvidersAcronym.SELF_HOSTED) {
      return makeServerCreateDataForSelfHosted(formData)
    }

    const selectedProvider = getSelectedProviderAcronym(
      formData.credential_id.value
    )?.toString()

    if (selectedProvider) {
      return makeServerCreateDataForCSP(formData)
    }
  }

  const onSubmit: SubmitHandler<CreateServerProps> = (formData): void => {
    if (openedEnvironment.data !== null) {
      const environmentId = openedEnvironment.data.id

      const serverCreateData = makeServerCreateData(formData)

      if (serverCreateData) {
        addServerToProject(environmentId, serverCreateData)
      }
    }
  }

  const onCancel = () => {
    navigate('../')
  }

  const handleRedirectAfterSuccess = () => {
    const { SELF_HOSTED } = ProvidersAcronym

    const isSelfHosted = provider === SELF_HOSTED
    if (openedServer.data && isSelfHosted) {
      navigate(
        path.join(
          '/',
          'projects',
          projectId,
          'environments',
          environmentId,
          'servers',
          String(openedServer.data.id),
          'setup'
        )
      )
    } else if (openedServer.actionId) {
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
  }, [
    provider,
  ])

  useEffect(() => {
    fetchCloudProviders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (openedServer.success) {
      Analytics.trackActionEvent('Resource Operation', {
        id: openedServer.id,
        name: 'server',
        operation: 'create',
        provider_name: openedServer.data?.provider_name_human_readable,
      })
      handleRedirectAfterSuccess()
      resetOpenedServerData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedServer.success,
    openedServer.actionId,
    openedServer.data,
    provider,
  ])

  const validCloudProviders = cloudProviders.providers || []

  const cloudProvidersOptions: OptionProps[] = validCloudProviders.map(
    ({ code, name }) => ({
      value: code,
      label: name,
      icon: code,
    })
  )

  const steppers: StepperDataProps<CreateServerProps>[] = [
    {
      label: 'Provider',
      component: (
        <ProviderStep
          key="provider_step"
          onChangeProvider={handleChangeProvider}
          cloudProviderOptions={cloudProvidersOptions}
          loadingProviders={loadingProviders}
        />
      ),
      validateFields: [
        'provision_settings',
        'credential_id',
      ],
    },
    {
      label: specificationsStepDetails.label,
      component: <SpecificationsStep2 provider={provider!} />,
      validateFields: specificationsStepDetails.validateFields,
    },
    {
      label: 'Server OS',
      component: <SpecificationsStep3 provider={provider!} />,
      validateFields: [
        'serverOs',
        'servername',
        'hostname',
        'maxParallelActions',
        'osVersion',
      ],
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
