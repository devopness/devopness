import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import usePipeline from 'src/services/hooks/pipeline'
import int from 'src/utils/int'

interface PipelineRemoveFormProps {
  projectId: string | number
  environmentId: string | number
  applicationId: string | number
  pipelineId: string | number
}

function PipelineRemoveForm({
  projectId,
  environmentId,
  applicationId,
  pipelineId,
}: PipelineRemoveFormProps) {
  const pipelineResourceId = int(pipelineId)
  const {
    data: pipeline,
    error,
    isError,
    isLoading,
    isValidating,
    remove,
    isSubmitting,
  } = usePipeline(pipelineResourceId)

  const applicationPipelineResourceContext = {
    data: pipeline,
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
      const resolvedResourceId = int(_payload.resourceId) ?? pipelineResourceId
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
      collection="pipelines"
      collectionId={pipelineId}
      resourceContext={applicationPipelineResourceContext}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/pipelines/${pipelineId}`}
      fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}#pipelines`}
      resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`}
      notificationResourceType="pipeline"
      confirmationStepConfig={{
        confirmationActionVerb: 'remove',
        confirmationActionNoun: 'removal',
        confirmationFieldName: 'resourceName',
      }}
    />
  )
}

export { PipelineRemoveForm }
