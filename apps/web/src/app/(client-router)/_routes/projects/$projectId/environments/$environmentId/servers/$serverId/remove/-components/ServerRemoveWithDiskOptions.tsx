import { SdkModels } from '@devopness/sdk-js'
import { useStaticCloudProviderServices } from '@hooks/static'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import useServer from 'src/services/hooks/server'
import int from 'src/utils/int'

import { DiskVolumesStep } from '../../../-components/DiskVolumesStep'

interface ServerRemoveWithDiskOptionsProps {
  projectId: string | number
  environmentId: string | number
  serverId: string | number
}

function ServerRemoveWithDiskOptions({
  projectId,
  environmentId,
  serverId,
}: ServerRemoveWithDiskOptionsProps) {
  const serverResourceId = int(serverId)
  const {
    data: server,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove,
  } = useServer(serverResourceId)

  const { data: staticData, isLoading: isLoadingStatic } =
    useStaticCloudProviderServices(
      server && 'cloud_service_code' in server
        ? server.cloud_service_code
        : undefined
    )

  const resourceTypeData = staticData?.data.resource_types?.find(
    (resourceTypeData) =>
      resourceTypeData?.devopness_resource_type ===
      SdkModels.ResourceType.Server
  )
  const canKeepPersistentDisks = Boolean(
    resourceTypeData?.can_keep_disk_after_delete_server
  )
  const cspName = server?.provider_name_human_readable ?? 'Cloud Provider'

  const serverResourceContext = {
    data: server,
    error,
    isError,
    isLoading,
    isSubmitting,
    isValidating,
    remove: (
      _payload: {
        resourceId?: string | number
        teamInvitationId?: string | number
        subResourceId?: string | number
        destroyServerDisk?: boolean
      },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => {
      const resolvedResourceId = int(_payload.resourceId) ?? serverResourceId
      if (resolvedResourceId === undefined) return

      remove(
        {
          ..._payload,
          resourceId: resolvedResourceId,
        },
        onSuccess,
        onError
      )
    },
  }

  const additionalSteppers: StepperDataProps<any>[] = [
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
  ]

  return (
    <RemoveResourceForm
      collection="servers"
      collectionId={serverId}
      additionalSteppers={additionalSteppers}
      resourceContext={serverResourceContext}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}/servers/${serverId}`}
      fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/servers`}
      resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}/servers`}
      notificationResourceType="server"
      confirmationStepConfig={{
        confirmationActionVerb: 'remove',
        confirmationActionNoun: 'removal',
        confirmationFieldName: 'resourceName',
        showLinkedResourcesTable: true,
      }}
    />
  )
}

export { ServerRemoveWithDiskOptions }
export type { ServerRemoveWithDiskOptionsProps }
