import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import int from 'src/utils/int'

interface ServiceFileRemoveFormProps {
  projectId: string | number
  environmentId: string | number
  serviceId: string | number
  fileId: string | number
}

function ServiceFileRemoveForm({
  projectId,
  environmentId,
  serviceId,
  fileId,
}: ServiceFileRemoveFormProps) {
  const {
    data: configFile,
    error,
    isError,
    isLoading,
    isValidating,
    remove,
    isSubmitting,
  } = useConfigFile({
    variableId: int(fileId),
  })

  const serviceFileResourceContext = {
    data: configFile,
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
      const resolvedResourceId = int(_payload.resourceId) ?? int(fileId)
      remove(
        {
          resourceId: resolvedResourceId,
        },
        onSuccess,
        onError
      )
    },
  }

  return (
    <RemoveResourceForm
      collection="files"
      collectionId={fileId}
      resourceContext={serviceFileResourceContext}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}/services/${serviceId}#files`}
      fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/services/${serviceId}#files`}
      resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}/services/${serviceId}`}
      notificationResourceType="file"
      confirmationStepConfig={{
        confirmationActionVerb: 'remove',
        confirmationActionNoun: 'removal',
        confirmationFieldName: 'resourceName',
      }}
    />
  )
}

export { ServiceFileRemoveForm }
export type { ServiceFileRemoveFormProps }
