import { useParams } from '@tanstack/react-router'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useUserOAuthClient } from 'src/services/hooks/user'

function RevokeConnectedAppForm() {
  const { clientId } = useParams({
    from: '/profile/connected-apps/$clientId/revoke/',
  })
  const connectedApp = useUserOAuthClient(clientId)

  return (
    <RemoveResourceForm
      collection="connected-apps"
      collectionId={clientId}
      cancelRedirect="/profile/connected-apps"
      fallbackRedirect="/profile/connected-apps"
      resourceContext={connectedApp}
      confirmationStepConfig={{
        confirmationActionVerb: 'revoke',
        confirmationActionNoun: 'revocation',
        confirmationFieldName: 'name',
        customDangerMessage:
          'Proceeding will revoke every access and refresh token granted to this app. This action CANNOT BE UNDONE!',
      }}
      notificationResourceType="connected-app"
    />
  )
}

export { RevokeConnectedAppForm as Revoke }
