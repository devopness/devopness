import { useParams } from '@tanstack/react-router'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import int from 'src/utils/int'

function RevokeApiTokenForm() {
  const { projectId, tokenId } = useParams({
    from: '/projects/$projectId/api-tokens/$tokenId/revoke/',
  })
  const resolvedProjectId = int(projectId)
  const projectApiToken = useProjectAPIToken(resolvedProjectId, tokenId)

  return (
    <RemoveResourceForm
      collection="api-tokens"
      collectionId={tokenId}
      cancelRedirect={`/projects/${projectId}/api-tokens`}
      fallbackRedirect={`/projects/${projectId}/api-tokens`}
      resourceContext={projectApiToken}
      confirmationStepConfig={{
        confirmationActionVerb: 'revoke',
        confirmationActionNoun: 'revocation',
        confirmationFieldName: 'name',
        customDangerMessage:
          'Proceeding with this action will permanently revoke this token. This action CANNOT BE UNDONE!',
      }}
      notificationResourceType="api-token"
    />
  )
}

export { RevokeApiTokenForm as Revoke }
