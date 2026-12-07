import { useParams } from '@tanstack/react-router'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useUserToken } from 'src/services/hooks/user'

function RevokeTokenForm() {
  const { personalAccessTokenId } = useParams({
    from: '/profile/personal-access-tokens/$personalAccessTokenId/revoke/',
  })
  const personalAccessToken = useUserToken(personalAccessTokenId)

  return (
    <RemoveResourceForm
      collection="personal-access-tokens"
      collectionId={personalAccessTokenId}
      cancelRedirect="/profile/personal-access-tokens"
      fallbackRedirect="/profile/personal-access-tokens"
      resourceContext={personalAccessToken}
      confirmationStepConfig={{
        confirmationActionVerb: 'revoke',
        confirmationActionNoun: 'revocation',
        confirmationFieldName: 'name',
        customDangerMessage:
          'Proceeding with this action will permanently revoke this token. This action CANNOT BE UNDONE!',
      }}
      notificationResourceType="personal-access-token"
    />
  )
}

export { RevokeTokenForm as Revoke }
