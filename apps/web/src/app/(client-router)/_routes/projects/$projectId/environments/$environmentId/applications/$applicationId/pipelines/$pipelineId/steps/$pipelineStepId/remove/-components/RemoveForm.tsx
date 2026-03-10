import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import int from 'src/utils/int'

interface PipelineStepRemoveFormProps {
  projectId: string | number
  environmentId: string | number
  applicationId: string | number
  pipelineId: string | number
  pipelineStepId: string | number
}

function PipelineStepRemoveForm({
  projectId,
  environmentId,
  applicationId,
  pipelineId,
  pipelineStepId,
}: PipelineStepRemoveFormProps) {
  const pipelineResourceId = int(pipelineId)
  const pipelineStepResourceId = int(pipelineStepId)
  const {
    data: pipelineStep,
    error,
    isError,
    isLoading,
    isValidating,
    remove,
    isSubmitting,
  } = usePipelineStep({
    pipelineId: pipelineResourceId,
    stepId: pipelineStepResourceId,
  })

  const pipelineStepResourceContext = {
    data: pipelineStep,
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
      const resolvedResourceId =
        int(_payload.resourceId) ?? pipelineStepResourceId
      if (resolvedResourceId === undefined) return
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
      collection="steps"
      collectionId={pipelineStepId}
      resourceContext={pipelineStepResourceContext}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/pipelines/${pipelineId}/steps/${pipelineStepId}`}
      fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/pipelines/${pipelineId}#steps`}
      resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/pipelines/${pipelineId}`}
      notificationResourceType="step"
      confirmationStepConfig={{
        confirmationActionVerb: 'remove',
        confirmationActionNoun: 'removal',
        confirmationFieldName: 'resourceName',
      }}
    />
  )
}

export { PipelineStepRemoveForm }
