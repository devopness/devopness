import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'

interface ServiceVariableRemoveFormProps {
  projectId: string | number
  environmentId: string | number
  serviceId: string | number
  variableId: string | number
}

function ServiceVariableRemoveForm({
  projectId,
  environmentId,
  serviceId,
  variableId,
}: ServiceVariableRemoveFormProps) {
  const {
    data,
    error,
    isError,
    isLoading,
    isValidating,
    remove,
    isSubmitting,
  } = useVariable({
    variableId: int(variableId),
  })

  const serviceVariableResourceContext = {
    data,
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
      const resolvedResourceId = int(_payload.resourceId) ?? int(variableId)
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
      collection="variables"
      collectionId={variableId}
      resourceContext={serviceVariableResourceContext}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}/services/${serviceId}#variables`}
      fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/services/${serviceId}#variables`}
      resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}/services/${serviceId}`}
      notificationResourceType="variable"
      confirmationStepConfig={{
        confirmationActionVerb: 'remove',
        confirmationActionNoun: 'removal',
        confirmationFieldName: 'resourceName',
      }}
    />
  )
}

export { ServiceVariableRemoveForm }
export type { ServiceVariableRemoveFormProps }
