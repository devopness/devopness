import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import int from 'src/utils/int'

interface ConfigFileRemoveFormProps {
  projectId: string | number
  environmentId: string | number
  applicationId: string | number
  fileId: string | number
}

function ConfigFileRemoveForm({
  projectId,
  environmentId,
  applicationId,
  fileId,
}: ConfigFileRemoveFormProps) {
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

  const applicationConfigFileResourceContext = {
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
      resourceContext={applicationConfigFileResourceContext}
      cancelRedirect={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}#files`}
      fallbackRedirect={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}#files`}
      resourceBaseUrl={`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`}
      notificationResourceType="file"
      confirmationStepConfig={{
        confirmationActionVerb: 'remove',
        confirmationActionNoun: 'removal',
        confirmationFieldName: 'resourceName',
      }}
    />
  )
}

export { ConfigFileRemoveForm }
export type { ConfigFileRemoveFormProps }
