import { useParams } from '@tanstack/react-router'
import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useUserOAuthClient } from 'src/services/hooks/user'

function DisconnectAppForm() {
  const { clientId } = useParams({
    from: '/profile/connected-apps/$clientId/disconnect/',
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
        confirmationActionVerb: 'disconnect',
        confirmationActionNoun: 'disconnection',
        confirmationFieldName: 'name',
        customDangerMessage:
          'Proceeding will revoke every access and refresh token granted to this app. This action CANNOT BE UNDONE!',
      }}
      notificationResourceType="connected-app"
    />
  )
}

export { DisconnectAppForm as Disconnect }
