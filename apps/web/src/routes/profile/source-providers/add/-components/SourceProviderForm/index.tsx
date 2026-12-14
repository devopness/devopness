import { useEffect, useRef, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { PageLoader } from '@devopness/ui-react'
import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'
import { useNavigate } from '@tanstack/react-router'
import { getAssetURLFor } from 'src/helpers/assets'
import { useCredential } from 'src/services/hooks/credentials'
import {
  decodeOAuthState,
  extractProviderQueryParams,
  getCredentialNavigationPath,
  type OAuthCallbackState,
} from 'src/utils/oauthState'
import { isDefined } from 'src/utils/typeGuards'

const GIF_SPACESHIP = getAssetURLFor('images/devopness_spaceship.gif')

type CallbackError =
  | 'missing_state'
  | 'invalid_state'
  | 'missing_required_params'
  | 'provider_error'
  | 'request_failed'
  | 'credential_not_found'
  | 'credential_update_failed'
  | null

const ERROR_MESSAGES: Record<
  NonNullable<CallbackError>,
  { title: string; description: string }
> = {
  missing_state: {
    title: 'Please start from the Credentials page',
    description: 'Go to the Credentials page and start the process from there.',
  },
  invalid_state: {
    title: 'Something went wrong',
    description: 'Please go back to the Credentials page and try again.',
  },
  missing_required_params: {
    title: 'Connection incomplete',
    description:
      'Some required information is missing. Please try again from the Credentials page.',
  },
  provider_error: {
    title: 'Authorization cancelled or failed',
    description:
      'The authorization was cancelled or failed. Please try again from the Credentials page.',
  },
  request_failed: {
    title: 'Could not save credential',
    description: 'Something went wrong while saving. Please try again.',
  },
  credential_not_found: {
    title: 'Credential not found',
    description: 'This credential was not found. It may have been deleted.',
  },
  credential_update_failed: {
    title: 'Could not update credential',
    description: 'Something went wrong while updating. Please try again.',
  },
}

/**
 * Generic OAuth and provider callback handler.
 *
 * Handles callbacks from any source provider (GitHub, GitLab, Bitbucket, etc.)
 * using a data-driven approach. The state parameter contains all configuration
 * including which query parameters to extract from the callback URL.
 *
 * Supports two modes:
 * - 'add': Create new credential
 * - 'edit': Re-authenticate existing credential (for GitHub App permission updates, etc.)
 *
 * Flow:
 * 1. Decode state parameter to get provider, auth_type, name, mode, provider_config
 * 2. Extract provider-specific query params using provider_config
 * 3. Create or update credential via API
 * 4. Navigate to credential details or return_to URL
 *
 * NOTE: This route and `/oauth/authorize` both deal with OAuth flows but serve opposite
 * directions and should NOT be merged:
 *
 * - THIS route (`/profile/source-providers/add`) is an **inbound callback** —
 *   Devopness receives authorization FROM an external provider to create a source credential.
 *   No user interaction — auto-processes and redirects.
 *
 * - `/oauth/authorize` is an **outbound OAuth consent screen** — a third-party client
 *   (e.g., Devopness MCP server in AI code editors) asks the user to grant access TO their
 *   Devopness account. Shows a consent form requiring explicit user confirmation.
 */
function SourceProviderForm() {
  const navigate = useNavigate()
  const query = new URLSearchParams(window.location.search)

  const [error, setError] = useState<CallbackError>(null)
  const [errorDetail, setErrorDetail] = useState<string | undefined>(undefined)
  const [state, setState] = useState<OAuthCallbackState | null>(null)

  // React strict mode (development only) intentionally double-invokes useEffect.
  // Use ref to prevent processing OAuth callback twice, which would create duplicate credentials.
  const processedRef = useRef(false)

  const {
    create: createCredential,
    update: updateCredential,
    isMutating: isCreating,
  } = useCredential(null)

  const getFormattedErrorsMessage = (value: unknown) =>
    (Array.isArray(value)
      ? value.flatMap((error) =>
          Object.entries(error as Record<string, string>)
        )
      : Object.entries(value as Record<string, string[]>)
    )
      .map(
        ([key, errors]) =>
          `${key}: ${Array.isArray(errors) ? errors.join(', ') : errors}`
      )
      .join('')

  useEffect(() => {
    // Prevent duplicate processing
    if (processedRef.current) return
    processedRef.current = true

    // Check for provider error first
    if (query.has('error')) {
      setErrorDetail(query.get('error') ?? undefined)
      setError('provider_error')
      return
    }

    // Decode and validate state parameter
    const stateParam = query.get('state')
    if (!stateParam) {
      setError('missing_state')
      return
    }

    const decodedState = decodeOAuthState(stateParam)
    if (!decodedState) {
      setError('invalid_state')
      return
    }

    setState(decodedState)

    // Extract provider-specific query parameters
    const { valid, params, missing } = extractProviderQueryParams(
      query,
      decodedState.provider_config
    )

    if (!valid) {
      setError('missing_required_params')
      return
    }

    // Handle mode-specific logic
    if (decodedState.mode === 'edit') {
      handleEditMode(decodedState, params)
    } else {
      handleAddMode(decodedState, params)
    }
  }, [])

  /**
   * Handles 'add' mode - creates new credential
   */
  const handleAddMode = (
    state: OAuthCallbackState,
    providerParams: Record<string, string>
  ) => {
    if (isCreating) return

    const credentialSettings: SdkModels.CredentialSourceProvider = {
      auth_type: state.auth_type as SdkModels.ProviderAuthType,
      ...providerParams,
    }

    createCredential(
      {
        organizationId: state.organization_id,
        provider_code: state.provider as SdkModels.ProviderCode,
        name: 'auto-generated-by-api',
        provider_type: SdkModels.ProviderType.SourceProvider,
        active: true,
        settings: {
          credential: credentialSettings,
        },
      },
      ({ data }) => {
        navigate({
          to: getCredentialNavigationPath(state, data.id),
        })
      },
      (apiError) => {
        const formattedErrorsMessage = isDefined(apiError.errors)
          ? getFormattedErrorsMessage(apiError.errors)
          : ''
        setErrorDetail(
          formattedErrorsMessage
            ? `${apiError.message}: ${formattedErrorsMessage}`
            : apiError.message
        )
        setError('request_failed')
      }
    )
  }

  /**
   * Handles 'edit' mode - updates existing credential
   *
   * In edit mode, the credential_id is passed in the state parameter.
   * We call PUT /credentials/{id} with the new credential data received
   * from the provider callback.
   */
  const handleEditMode = (
    state: OAuthCallbackState,
    providerParams: Record<string, string>
  ) => {
    if (!state.credential_id) {
      setError('credential_not_found')
      return
    }

    if (isCreating) return

    const credentialId: number = state.credential_id
    const credentialSettings: SdkModels.CredentialSourceProvider = {
      auth_type: state.auth_type as SdkModels.ProviderAuthType,
      ...providerParams,
    }

    updateCredential(
      {
        id: credentialId,
        name: 'auto-generated-by-api',
        settings: {
          credential: credentialSettings,
        },
      },
      // Success - navigate to credential details
      () => {
        navigate({
          to: getCredentialNavigationPath(state, credentialId!),
        })
      },
      // Error handling - same pattern as handleAddMode
      (apiError) => {
        const formattedErrorsMessage = isDefined(apiError.errors)
          ? getFormattedErrorsMessage(apiError.errors)
          : ''
        setErrorDetail(
          formattedErrorsMessage
            ? `${apiError.message}: ${formattedErrorsMessage}`
            : apiError.message
        )
        setError('credential_update_failed')
      }
    )
  }

  if (error) {
    const { title, description } = ERROR_MESSAGES[error]
    const pathToCredentials = state?.organization_id
      ? `/@${state.organization_id}/credentials`
      : null
    const homepage = import.meta.env.VITE_DEVOPNESS_WEB_APP_HOMEPAGE

    return (
      <StatusBanner
        tone="error"
        icon="error"
        title={title}
        description={description}
        detail={errorDetail}
        primaryAction={
          pathToCredentials
            ? { label: 'Go to Credentials', href: pathToCredentials }
            : { label: 'Go home', href: homepage }
        }
        secondaryAction={
          pathToCredentials ? { label: 'Go home', href: homepage } : undefined
        }
      />
    )
  }

  return <PageLoader imageSrc={GIF_SPACESHIP} />
}

export { SourceProviderForm }
