/**
 * OAuth callback state utilities.
 * Centralizes state encoding/decoding and query parameter extraction logic.
 */

import type { SdkModels } from '@devopness/sdk-js'

export interface OAuthCallbackState {
  provider: string
  auth_type: string
  organization_id: string
  name?: string
  mode: 'add' | 'edit'
  credential_id?: number
  return_to?: string
  provider_config: SdkModels.ProviderCallbackConfig[]
}

/**
 * Decodes base64-encoded OAuth state parameter.
 * @param stateParam - Base64 encoded JSON string from URL query
 * @returns Decoded state object or null if invalid
 */
export function decodeOAuthState(
  stateParam: string | null
): OAuthCallbackState | null {
  if (!stateParam) {
    return null
  }

  try {
    // JavaScript's btoa()/atob() only handles Latin-1 (ISO-8859-1), not UTF-8.
    // To support UTF-8 characters (emoji, accents, etc.) in credential names,
    // we convert each byte to a %-encoded sequence that decodeURIComponent can handle.
    // Standard approach: https://developer.mozilla.org/en-US/docs/Glossary/Base64#the_unicode_problem
    const jsonString = decodeURIComponent(
      atob(stateParam)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    const decoded = JSON.parse(jsonString)

    // Validate decoded object for security - reject malformed or malicious state params.
    // This prevents CSRF attacks where an attacker could inject arbitrary state values.
    if (
      typeof decoded !== 'object' ||
      decoded === null ||
      typeof decoded.provider !== 'string' ||
      typeof decoded.auth_type !== 'string' ||
      typeof decoded.organization_id !== 'string' ||
      (decoded.name !== undefined && typeof decoded.name !== 'string') ||
      (decoded.mode !== 'add' && decoded.mode !== 'edit') ||
      !Array.isArray(decoded.provider_config)
    ) {
      return null
    }

    return decoded as OAuthCallbackState
  } catch {
    // State decoding can fail if:
    // - Provider returns malformed base64 (rare but possible with some OAuth implementations)
    // - State was manually modified in the URL (security check)
    // - Encoding/decoding mismatch between environments
    // - Invalid JSON structure
    return null
  }
}

/**
 * Encodes OAuth state object as base64 JSON.
 * Supports UTF-8 characters (emoji, accents, etc.) in credential names.
 * @param state - OAuth callback state object
 * @returns Base64 encoded JSON string
 */
export function encodeOAuthState(state: OAuthCallbackState): string {
  // Encode UTF-8 safe base64 (handles emoji, accents, etc.)
  const jsonString = JSON.stringify(state)
  return btoa(
    encodeURIComponent(jsonString).replace(/%([0-9A-F]{2})/g, (_match, p1) =>
      String.fromCharCode(parseInt(p1, 16))
    )
  )
}

/**
 * Validation result for query parameters.
 */
interface QueryParamValidation {
  /** Whether all required params are present */
  valid: boolean
  /** Extracted parameter values */
  params: Record<string, string>
  /** Missing required parameter names */
  missing: string[]
}

/**
 * Extracts and validates provider-specific query parameters.
 * Uses provider_config from state to know which params to extract.
 *
 * @param query - URLSearchParams from callback URL
 * @param providerConfig - Provider-specific parameter configuration from API
 * @returns Validation result with extracted params and missing param list
 */
export function extractProviderQueryParams(
  query: URLSearchParams,
  providerConfig: SdkModels.ProviderCallbackConfig[]
): QueryParamValidation {
  const params: Record<string, string> = {}
  const missing: string[] = []

  for (const config of providerConfig) {
    const value = query.get(config.query_string)

    if (value) {
      params[config.field] = value
    } else if (config.required) {
      missing.push(config.query_string)
    }
  }

  return {
    valid: missing.length === 0,
    params,
    missing,
  }
}

/**
 * Gets navigation destination after credential creation.
 * Priority: state.return_to > credential details page
 *
 * @param state - OAuth callback state
 * @param credentialId - Created credential ID
 * @returns Navigation path
 */
export function getCredentialNavigationPath(
  state: OAuthCallbackState,
  credentialId: number
): string {
  if (state.return_to) {
    return state.return_to
  }
  return `/@${state.organization_id}/credentials/${credentialId}`
}
