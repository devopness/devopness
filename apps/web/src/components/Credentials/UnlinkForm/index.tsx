import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useCredential } from 'src/services/hooks/credentials'
import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials/credentialEnvironmentLink'
import { useEnvironment } from 'src/services/hooks/environment'

interface UnlinkCredentialFormProps {
  credentialId: number
  environmentId: number
  urlSlug: string
  fallbackRoute?: string
}

export function UnlinkCredentialForm({
  credentialId,
  environmentId,
  urlSlug,
  fallbackRoute,
}: UnlinkCredentialFormProps) {
  const {
    data: credential,
    isLoading: isCredentialLoading,
    error: credentialError,
  } = useCredential(credentialId)
  const {
    data: environment,
    isLoading: isEnvironmentLoading,
    error: environmentError,
  } = useEnvironment(environmentId)
  const { unlink, isUnlinking } = useCredentialEnvironmentLink({
    environmentId,
  })

  const credentialName = credential?.name || 'this credential'
  const environmentName = environment?.name || 'environment'
  const isLoading = isCredentialLoading || isEnvironmentLoading
  const isError = !!credentialError || !!environmentError
  const defaultFallbackRoute = `/@${urlSlug}/credentials/${credentialId}#environments`
  const redirectRoute = fallbackRoute ?? defaultFallbackRoute
  const customDangerMessage = `By unlinking the credential "${credentialName}" from environment "${environmentName}", resources in this environment will no longer be able to use this credential.`

  const unlinkCredentialContext = {
    data: {
      name: credentialName,
      id: credentialId,
    },
    error: credentialError ?? environmentError,
    isError,
    isLoading,
    isSubmitting: isUnlinking,
    isValidating: false,
    remove: (
      _payload: { teamInvitationId?: string | number },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => {
      return unlink({ credentialId, environmentId }, onSuccess, onError)
    },
  }

  return (
    <RemoveResourceForm
      collection="credentials"
      collectionId={credentialId}
      notificationOperation="unlink"
      resourceContext={unlinkCredentialContext}
      confirmationStepConfig={{
        confirmationActionVerb: 'unlink',
        confirmationActionNoun: 'unlinking',
        confirmationFieldName: 'resourceName',
        resourceLabel: credentialName,
        customDangerMessage,
      }}
      fallbackRedirect={redirectRoute}
      cancelRedirect={redirectRoute}
    />
  )
}
