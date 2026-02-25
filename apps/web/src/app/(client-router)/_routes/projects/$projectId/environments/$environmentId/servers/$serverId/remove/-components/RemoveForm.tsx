import { useCallback, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCloudProviderServices } from '@hooks/static'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { ConfirmationStep } from 'src/components/Resources/Remove/ConfirmationStep'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import int from 'src/utils/int'
import { getResourceName } from 'src/utils/resourceType'
import { isDefined, isValidAction } from 'src/utils/type-guards'

import { DiskVolumesStep } from '../../../-components/DiskVolumesStep'

interface ServerRemoveFormProps {
  projectId: string
  environmentId: string
  serverId: string
}

function ServerRemoveForm({
  projectId,
  environmentId,
  serverId,
}: ServerRemoveFormProps) {
  const navigate = useNavigate()
  const useFormMethods = useForm({
    defaultValues: {
      deletePersistentDisks: 'no',
      confirmCheckbox: false,
      resourceName: '',
    },
    mode: 'onSubmit',
  })
  const { triggerNotification } = useNotifications()
  const [
    error,
    setError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const { servers } = useResource({
    resourceTypePlural: 'servers',
    resourceId: int(serverId),
  })

  const { data: staticData, isLoading: isLoadingStatic } =
    useStaticCloudProviderServices(
      servers?.data && 'cloud_service_code' in servers.data
        ? servers.data.cloud_service_code
        : undefined
    )

  const resourceTypeData = staticData?.data.resource_types?.find(
    (resourceTypeData) =>
      resourceTypeData?.devopness_resource_type ===
      SdkModels.ResourceType.Server
  )
  const removeOperationSettings = resourceTypeData?.operation_custom_settings
  const isDeleteOperation =
    removeOperationSettings?.operation_human_readable === 'Delete'

  const resourceName = getResourceName(servers?.data)
  const cspName =
    servers?.data?.provider_name_human_readable ?? 'Cloud Provider'

  const onSubmit = useCallback(() => {
    const onSuccess = (response: any) => {
      triggerNotification({
        resourceType: 'server',
        operation: 'remove',
      })

      const actionId = response?.actionId
      if (isValidAction(actionId)) {
        navigate({
          to: `/actions/${String(actionId)}` as any,
        })
      } else {
        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/servers`,
        })
      }
    }

    const onError = (response: SdkExceptions.ErrorResponseData) => {
      setError(response)
    }

    const isToDestroyServerDisk =
      useFormMethods.watch('deletePersistentDisks') === 'yes'

    if (!servers || !('remove' in servers)) return

    servers.remove(
      {
        resourceId: int(serverId)!,
        destroyServerDisk: isToDestroyServerDisk,
      },
      onSuccess,
      onError
    )
  }, [
    servers,
    serverId,
    environmentId,
    projectId,
    navigate,
    triggerNotification,
    useFormMethods,
  ])

  const onCancel = useCallback(() => {
    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/servers/${serverId}`,
    })
  }, [
    navigate,
    projectId,
    environmentId,
    serverId,
  ])

  const canKeepPersistentDisks = Boolean(
    resourceTypeData?.can_keep_disk_after_delete_server
  )

  const steppers: StepperDataProps<any>[] = [
    {
      label: 'Disk Volumes',
      component: (
        <DiskVolumesStep
          cspName={cspName}
          canKeepPersistentDisks={canKeepPersistentDisks}
        />
      ),
      validateFields: [
        'deletePersistentDisks',
      ],
    },
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          cspName={cspName}
          resource={{
            id: int(serverId),
            name: resourceName,
            type: 'servers',
            humanReadableType: label.server,
            baseUrl: `/projects/${projectId}/environments/${environmentId}/servers`,
          }}
          isDeleteOperation={isDeleteOperation}
        />
      ),
      validateFields: [
        'confirmCheckbox',
        'resourceName',
      ],
    },
  ]

  const isLoading = servers?.isLoading || isLoadingStatic

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={servers?.isSubmitting}
          error={error}
        />
      </FormProvider>
    </Container>
  )
}

export { ServerRemoveForm }
export type { ServerRemoveFormProps }
