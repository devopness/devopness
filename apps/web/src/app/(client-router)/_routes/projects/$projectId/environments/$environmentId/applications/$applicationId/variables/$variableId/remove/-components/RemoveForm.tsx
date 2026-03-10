import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'

interface VariableRemoveFormProps {
  projectId: string
  environmentId: string
  applicationId: string
  variableId: string
}

function VariableRemoveForm({
  projectId,
  environmentId,
  applicationId,
  variableId,
}: VariableRemoveFormProps) {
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

  const applicationVariableResourceContext = {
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
      resourceContext={applicationVariableResourceContext}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}#variables`}
      fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}#variables`}
      resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`}
      notificationResourceType="variable"
      confirmationStepConfig={{
        confirmationActionVerb: 'remove',
        confirmationActionNoun: 'removal',
        confirmationFieldName: 'resourceName',
      }}
    />
  )
}

export { VariableRemoveForm }
export type { VariableRemoveFormProps }
