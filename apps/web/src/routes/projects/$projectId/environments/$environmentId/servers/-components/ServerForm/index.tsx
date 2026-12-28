import { useMemo, useState } from 'react'
import { Container } from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCredential } from '@hooks/static'
import { useNavigate, useLocation } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { MultiStepForm, type StepperDataProps } from '@devopness/ui-react'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { Analytics } from 'src/helpers/Analytics'
import { useProject } from 'src/services/hooks/project'
import { useServers } from 'src/services/hooks/servers'
import int from 'src/utils/int'
import { isValidAction as isValidId } from 'src/utils/typeGuards'

import type { CredentialStepFormData } from './CredentialStep'
import { CredentialStep } from './CredentialStep'
import { DEFAULT_SERVER_MAX_PARALLEL_ACTIONS } from './EditStep'
import type { ProvisionSettingsStepFormData } from './Forms/ProviderProvisionSettingsForm'
import type { ServerOsStepFormData } from './Forms/ProviderServerOS'
import type { SelfHostedStepFormData } from './Forms/SelfHostedForm'
import { selfHostedStepDetails } from './Forms/SelfHostedForm'
import ReviewStep from './ReviewStep'
import { ServerOsStep } from './ServerOsStep'
import { ProviderSettingsOrSelfHostedConnectStep } from './SettingsOrConnectStep'

type StepDetails = Omit<StepperDataProps, 'component' | 'validateFields'> &
  Partial<Pick<StepperDataProps, 'validateFields'>>

type FormData = CredentialStepFormData &
  Partial<ProvisionSettingsStepFormData> &
  ServerOsStepFormData &
  SelfHostedStepFormData

const DEFAULT_STORAGE_SIZE = 20

interface ServerFormProps {
  projectId: string | number
  environmentId: string | number
}

function ServerForm({ projectId, environmentId }: ServerFormProps) {
  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const returnTo = (location.search as { returnTo?: string }).returnTo

  const isEditPage =
    location.pathname !==
    `/projects/${projectId}/environments/${environmentId}/servers/add`

  const { add, isSubmitting, convertToHostname } = useServers({
    environmentId: int(environmentId),
  })
  const { data: project } = useProject(Number(projectId))

  const useFormMethods = useForm<FormData>({
    mode: 'onBlur',
  })

  const onSubmit: SubmitHandler<FormData> = (formData) => {
    if (!formData.credential_provider) {
      useFormMethods.setError('credential_provider', {
        type: 'required',
        message: 'Select a cloud provider.',
      })
      return
    }

    if (!formData.cloud_service) {
      useFormMethods.setError('cloud_service', {
        type: 'required',
        message: 'Select a cloud service.',
      })
      return
    }

    if (!formData.os_version_code) {
      useFormMethods.setError('os_version_code', {
        type: 'required',
        message: 'Select an operating system version.',
      })
      return
    }

    const selfHostedServerCreateData = {
      hostname: convertToHostname(formData.name ?? ''),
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
      hostname: convertToHostname(formData.name ?? ''),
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
          instance_type: formData.instance?.value as string,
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

        if (returnTo) {
          navigate({ to: returnTo })
          return
        }

        if (isValidId(actionId)) {
          navigate({ to: `/actions/${actionId}` })
          return
        }

        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/servers/${server.id}/connect`,
        })
      },
      (err) => {
        setFormError(err)
      }
    )
  }

  const onCancel = () => {
    if (returnTo) {
      navigate({ to: returnTo })
      return
    }

    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/servers`,
    })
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
  }, [credentialProvider, staticCredentialData])

  const steppers: StepperDataProps[] = [
    {
      label: label.credential,
      component: (
        <CredentialStep organizationSlug={project?.organization?.url_slug} />
      ),
      validateFields: ['credential_provider', 'credential_id'],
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
      // 'hostname' field is only rendered on edit page
      // so conditionally passing it only on edit page
      // to prevent error on the add server page because of field not being present
      validateFields: isEditPage
        ? ['server_os', 'name', 'hostname', 'os_version_code']
        : ['server_os', 'name', 'os_version_code'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<FormData> {...useFormMethods}>
        <MultiStepForm<FormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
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

export { ServerForm }
export type { FormData, ServerFormProps, StepDetails }
