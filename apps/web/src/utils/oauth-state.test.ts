import type { SdkModels } from '@devopness/sdk-js'

import {
  decodeOAuthState,
  encodeOAuthState,
  extractProviderQueryParams,
  getCredentialNavigationPath,
  type OAuthCallbackState,
} from './oauth-state'

describe('oauth-state utilities', () => {
  describe('decodeOAuthState', () => {
    it('should decode valid base64 JSON state', () => {
      const state: OAuthCallbackState = {
        provider: 'github',
        auth_type: 'oauth',
        organization_id: 'org_123',
        name: 'My GitHub',
        mode: 'add',
        provider_config: [
          {
            field: 'callback_code',
            query_string: 'code',
            required: true,
            type: 'string',
          },
        ],
      }

      const encoded = encodeOAuthState(state)
      const decoded = decodeOAuthState(encoded)

      expect(decoded).toEqual(state)
    })

    it('should decode state with UTF-8 characters (emoji, accents)', () => {
      const state: OAuthCallbackState = {
        provider: 'github',
        auth_type: 'oauth',
        organization_id: 'org_123',
        name: '🚀 Minha Configuração São Paulo',
        mode: 'add',
        provider_config: [],
      }

      const encoded = encodeOAuthState(state)
      const decoded = decodeOAuthState(encoded)

      expect(decoded).toEqual(state)
    })

    it('should return null for invalid base64', () => {
      const result = decodeOAuthState('not-valid-base64')
      expect(result).toBeNull()
    })

    it('should return null for null input', () => {
      const result = decodeOAuthState(null)
      expect(result).toBeNull()
    })

    it('should return null for empty string', () => {
      const result = decodeOAuthState('')
      expect(result).toBeNull()
    })

    it('should return null for valid base64 but invalid JSON', () => {
      const invalidJson = btoa('not json')
      const result = decodeOAuthState(invalidJson)
      expect(result).toBeNull()
    })

    it('should return null for valid JSON but missing required fields', () => {
      // Empty object
      const emptyState = encodeOAuthState({} as OAuthCallbackState)
      expect(decodeOAuthState(emptyState)).toBeNull()

      // Missing provider
      const missingProvider = btoa(
        JSON.stringify({
          auth_type: 'oauth',
          organization_id: 'org_123',
          name: 'Test',
          mode: 'add',
          provider_config: [],
        })
      )
      expect(decodeOAuthState(missingProvider)).toBeNull()

      // Invalid mode
      const invalidMode = btoa(
        JSON.stringify({
          provider: 'github',
          auth_type: 'oauth',
          organization_id: 'org_123',
          name: 'Test',
          mode: 'invalid',
          provider_config: [],
        })
      )
      expect(decodeOAuthState(invalidMode)).toBeNull()

      // provider_config not an array
      const invalidConfig = btoa(
        JSON.stringify({
          provider: 'github',
          auth_type: 'oauth',
          organization_id: 'org_123',
          name: 'Test',
          mode: 'add',
          provider_config: 'not-array',
        })
      )
      expect(decodeOAuthState(invalidConfig)).toBeNull()
    })
  })

  describe('encodeOAuthState', () => {
    it('should encode state as base64 JSON', () => {
      const state: OAuthCallbackState = {
        provider: 'gitlab',
        auth_type: 'oauth',
        organization_id: 'org_456',
        name: 'My GitLab',
        mode: 'add',
        provider_config: [
          {
            field: 'callback_code',
            query_string: 'code',
            required: true,
            type: 'string',
          },
        ],
      }

      const encoded = encodeOAuthState(state)
      const decoded = decodeOAuthState(encoded)

      expect(decoded).toEqual(state)
    })

    it('should handle UTF-8 characters without throwing', () => {
      const state: OAuthCallbackState = {
        provider: 'github',
        auth_type: 'oauth',
        organization_id: 'org_123',
        name: '🎉 Configuração João São Paulo 北京',
        mode: 'add',
        provider_config: [],
      }

      expect(() => encodeOAuthState(state)).not.toThrow()

      const encoded = encodeOAuthState(state)
      const decoded = decodeOAuthState(encoded)

      expect(decoded).toEqual(state)
    })

    it('should roundtrip encode/decode', () => {
      const state: OAuthCallbackState = {
        provider: 'github',
        auth_type: 'application',
        organization_id: 'org_789',
        name: 'My App',
        mode: 'edit',
        return_to: '/@org_789/projects/1',
        provider_config: [
          {
            field: 'installation_id',
            query_string: 'installation_id',
            required: true,
            type: 'string',
          },
        ],
      }

      const encoded = encodeOAuthState(state)
      const decoded = decodeOAuthState(encoded)

      expect(decoded).toEqual(state)
    })

    it('should roundtrip with optional fields', () => {
      const state: OAuthCallbackState = {
        provider: 'github',
        auth_type: 'oauth',
        organization_id: 'org_123',
        name: 'Test',
        mode: 'edit',
        credential_id: 456,
        return_to: '/@org_123/projects',
        provider_config: [],
      }

      const encoded = encodeOAuthState(state)
      const decoded = decodeOAuthState(encoded)

      expect(decoded).toEqual(state)
    })
  })

  describe('extractProviderQueryParams', () => {
    it('should extract all configured query params', () => {
      const query = new URLSearchParams('?code=abc123&state=xyz')
      const config: SdkModels.ProviderCallbackConfig[] = [
        {
          field: 'callback_code',
          query_string: 'code',
          required: true,
          type: 'string',
        },
      ]

      const result = extractProviderQueryParams(query, config)

      expect(result).toEqual({
        valid: true,
        params: { callback_code: 'abc123' },
        missing: [],
      })
    })

    it('should extract multiple params', () => {
      const query = new URLSearchParams(
        '?installation_id=12345&setup_action=install&state=xyz'
      )
      const config: SdkModels.ProviderCallbackConfig[] = [
        {
          field: 'installation_id',
          query_string: 'installation_id',
          required: true,
          type: 'string',
        },
        {
          field: 'setup_action',
          query_string: 'setup_action',
          required: true,
          type: 'string',
        },
      ]

      const result = extractProviderQueryParams(query, config)

      expect(result).toEqual({
        valid: true,
        params: {
          installation_id: '12345',
          setup_action: 'install',
        },
        missing: [],
      })
    })

    it('should mark as invalid when required param is missing', () => {
      const query = new URLSearchParams('?state=xyz')
      const config: SdkModels.ProviderCallbackConfig[] = [
        {
          field: 'callback_code',
          query_string: 'code',
          required: true,
          type: 'string',
        },
      ]

      const result = extractProviderQueryParams(query, config)

      expect(result).toEqual({
        valid: false,
        params: {},
        missing: [
          'code',
        ],
      })
    })

    it('should allow optional params to be missing', () => {
      const query = new URLSearchParams('?code=abc123')
      const config: SdkModels.ProviderCallbackConfig[] = [
        {
          field: 'callback_code',
          query_string: 'code',
          required: true,
          type: 'string',
        },
        {
          field: 'optional_param',
          query_string: 'optional',
          required: false,
          type: 'string',
        },
      ]

      const result = extractProviderQueryParams(query, config)

      expect(result).toEqual({
        valid: true,
        params: { callback_code: 'abc123' },
        missing: [],
      })
    })

    it('should handle empty config', () => {
      const query = new URLSearchParams('?code=abc123')
      const config: SdkModels.ProviderCallbackConfig[] = []

      const result = extractProviderQueryParams(query, config)

      expect(result).toEqual({
        valid: true,
        params: {},
        missing: [],
      })
    })
  })

  describe('getCredentialNavigationPath', () => {
    it('should return return_to when provided', () => {
      const state: OAuthCallbackState = {
        provider: 'github',
        auth_type: 'oauth',
        organization_id: 'org_123',
        name: 'My GitHub',
        mode: 'add',
        return_to: '/@org_123/projects/1/environments/2',
        provider_config: [],
      }

      const path = getCredentialNavigationPath(state, 456)

      expect(path).toBe('/@org_123/projects/1/environments/2')
    })

    it('should return credential details path when return_to is not provided', () => {
      const state: OAuthCallbackState = {
        provider: 'github',
        auth_type: 'oauth',
        organization_id: 'org_789',
        name: 'My GitHub',
        mode: 'add',
        provider_config: [],
      }

      const path = getCredentialNavigationPath(state, 123)

      expect(path).toBe('/@org_789/credentials/123')
    })
  })
})
