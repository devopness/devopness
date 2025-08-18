import React, { useState, useMemo } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCredential } from '@hooks/static'
import { useParams } from '@reach/router'

import type { CredentialStepFormData } from './CredentialStep'
import { CredentialStep } from './CredentialStep'
import type { ProvisionSettingsStepFormData } from './Forms/ProviderProvisionSettingsForm'
import type { ServerOsStepFormData } from './Forms/ProviderServerOS'
import type { SelfHostedStepFormData } from './Forms/SelfHostedForm'
import { selfHostedStepDetails } from './Forms/SelfHostedForm'
import ReviewStep from './ReviewStep'
import { ServerOsStep } from './ServerOsStep'
import { ProviderSettingsOrSelfHostedConnectStep } from './SettingsOrConnectStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import useLocation from 'src/hooks/useLocation'
import { DEFAULT_SERVER_MAX_PARALLEL_ACTIONS } from 'src/pages/Servers/Edit/EditStep'
import { servers } from 'src/services/devopness'
import { useServers } from 'src/services/hooks/servers'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined, isValidAction as isValidId } from 'src/utils/type-guards'

type StepDetails = Omit<StepperDataProps<any>, 'component' | 'validateFields'> &
  Partial<Pick<StepperDataProps<any>, 'validateFields'>>

type FormData = CredentialStepFormData &
  Partial<ProvisionSettingsStepFormData> &
  ServerOsStepFormData &
  SelfHostedStepFormData

const DEFAULT_STORAGE_SIZE = 20

type AddServerPageParams = Pick<RouteParams, 'projectId' | 'environmentId'>

function AddServer() {
  const { projectId, environmentId } = useParams<AddServerPageParams>()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { navigate } = useLocation()

  const { add, isSubmitting } = useServers({
    environmentId: int(environmentId),
  })

  const useFormMethods = useForm<FormData>({
    mode: 'onBlur',
  })

  const onSubmit: SubmitHandler<FormData> = (formData) => {
    const selfHostedServerCreateData = {
      hostname: servers.convertToHostname(formData.name ?? ''),
      ip_address: formData.ip_address,
      ssh_port: formData.ssh_port,
      max_parallel_actions: DEFAULT_SERVER_MAX_PARALLEL_ACTIONS,
      blueprint: [],
      provision_input: {
        cloud_service_code: formData.cloud_service
          .value as SdkModels.ServerCloudServiceCode,
        settings: {
          os_version_code: formData.os_version_code.value,
        },
      },
    } as const satisfies SdkModels.ServerEnvironmentCreate

    const cspServerCreateData = {
      hostname: servers.convertToHostname(formData.name ?? ''),
      blueprint: [],
      max_parallel_actions: DEFAULT_SERVER_MAX_PARALLEL_ACTIONS,
      credential_id:
        formData.credential_id?.value !== 'add-credential'
          ? String(formData.credential_id?.value)
          : undefined,
      provision_input: {
        subnet_id:
          formData.subnet?.value !== 'add-subnet'
            ? formData.subnet?.value?.id
            : undefined,
        cloud_service_code: formData.cloud_service
          .value as SdkModels.ServerCloudServiceCode,
        settings: {
          storage_size: formData.storage_size ?? DEFAULT_STORAGE_SIZE,
          instance_type: formData.instance?.value,
          region: formData.region?.value,
          os_version_code: formData.os_version_code.value,
        },
      },
    } as const satisfies SdkModels.ServerEnvironmentCreate

    const isServerSelfHosted =
      formData.credential_provider.value ===
      SdkModels.StaticCloudProviderCode.SelfHosted

    add(
      isServerSelfHosted ? selfHostedServerCreateData : cspServerCreateData,
      ({ data: server, actionId }) => {
        Analytics.trackActionEvent('Resource Operation', {
          id: server.id,
          name: 'server',
          operation: 'create',
          provider_name: server.provider_name_human_readable,
        })

        if (isValidId(actionId)) {
          navigate(
            joinPaths([
              '/',
              'actions',
              String(actionId) as ':actionId',
            ])
          )
          return
        }

        navigate(
          joinPaths([
            '/',
            'projects',
            String(projectId) as ':projectId',
            'environments',
            String(environmentId) as ':environmentId',
            'servers',
            String(server.id) as ':serverId',
            'connect',
          ])
        )
      },
      (err) => {
        setFormError(err)
      }
    )
  }

  const onCancel = () => {
    navigate('../')
  }

  const credentialProvider = useFormMethods.watch('credential_provider') as
    | FormData['credential_provider']
    | undefined

  const { data: staticCredentialData } = useStaticCredential()

  /**
   * Determines the correct StepDetails configuration for the selected provider.
   * Self-hosted providers require a specific configuration (Custom label and explicit field validation).
   * For all other providers, the label is dynamically resolved from the supported_providers list returned
   * by useStaticCredential to ensure consistency and avoid hardcoding.
   */
  const providerSettingsOrSelfHostedConnectStepConfig = useMemo(() => {
    if (!credentialProvider?.value) {
      return {
        label: 'Cloud provider',
      } as const
    } else if (
      credentialProvider?.value === SdkModels.StaticCloudProviderCode.SelfHosted
    ) {
      return selfHostedStepDetails
    }

    const matchedProvider = staticCredentialData?.supported_providers.find(
      (p) => p.code === credentialProvider.value
    )

    return {
      label: matchedProvider?.name ?? 'Cloud provider',
    } as const
  }, [
    credentialProvider,
    staticCredentialData,
  ])

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: label.credential,
      component: <CredentialStep />,
      validateFields: [
        'credential_provider',
        'credential_id',
      ],
    },
    {
      validateFields: [
        'region',
        'network',
        'subnet',
        'instance',
        'storage_size',
      ],
      ...providerSettingsOrSelfHostedConnectStepConfig,
      label:
        credentialProvider?.label ??
        providerSettingsOrSelfHostedConnectStepConfig.label,
      component: <ProviderSettingsOrSelfHostedConnectStep />,
    },
    {
      label: 'Server OS',
      component: <ServerOsStep />,
      validateFields: [
        'server_os',
        'name',
        'hostname',
        'os_version_code',
      ],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider<FormData> {...useFormMethods}>
        <Steppers<FormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export type { StepDetails, FormData }
export { AddServer }
