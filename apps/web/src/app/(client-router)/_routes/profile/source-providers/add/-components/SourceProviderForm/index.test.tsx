import { useNavigate } from '@tanstack/react-router'
import { useCredential } from 'src/services/hooks/credentials'
import { render, waitFor } from 'tests-utils/custom-render'

import { SourceProviderForm } from './index'

// Mock hooks
jest.mock('src/services/hooks/credentials', () => ({
  useCredential: jest.fn(),
}))

jest.mock('@tanstack/react-router', () => ({
  useNavigate: jest.fn(),
}))

const mockUseCredential = useCredential as jest.MockedFunction<
  typeof useCredential
>
const mockUseNavigate = useNavigate as jest.MockedFunction<typeof useNavigate>

// Store original URLSearchParams
const OriginalURLSearchParams = global.URLSearchParams

describe('SourceProviderForm - Generic OAuth Callback Handler', () => {
  const mockNavigate = jest.fn()
  const mockCreateCredential = jest.fn()
  const mockUpdateCredential = jest.fn()
  let mockSearch = ''

  beforeEach(() => {
    jest.clearAllMocks()

    // Setup default mocks
    mockUseNavigate.mockReturnValue(mockNavigate)
    mockUseCredential.mockReturnValue({
      create: mockCreateCredential,
      update: mockUpdateCredential,
      isMutating: false,
    } as any)

    // Mock URLSearchParams to return our mockSearch value
    mockSearch = ''
    global.URLSearchParams = jest.fn().mockImplementation(() => {
      return new OriginalURLSearchParams(mockSearch)
    }) as any
  })

  afterEach(() => {
    // Restore original URLSearchParams
    global.URLSearchParams = OriginalURLSearchParams
  })

  describe('GitHub OAuth', () => {
    it('should create credential with OAuth code', async () => {
      const state = btoa(
        JSON.stringify({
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
        })
      )

      mockSearch = `?state=${state}&code=abc123`

      render(<SourceProviderForm />)

      await waitFor(() => {
        expect(mockCreateCredential).toHaveBeenCalledWith(
          expect.objectContaining({
            organizationId: 'org_123',
            provider_code: 'github',
            name: 'My GitHub',
            provider_type: 'source_provider',
            active: true,
            settings: {
              credential: {
                auth_type: 'oauth',
                callback_code: 'abc123',
              },
            },
          }),
          expect.any(Function),
          expect.any(Function)
        )
      })
    })
  })

  describe('GitHub App', () => {
    it('should create credential with installation_id and setup_action', async () => {
      const state = btoa(
        JSON.stringify({
          provider: 'github',
          auth_type: 'application',
          organization_id: 'org_123',
          name: 'My GitHub App',
          mode: 'add',
          provider_config: [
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
          ],
        })
      )

      mockSearch = `?state=${state}&installation_id=12345&setup_action=install`

      render(<SourceProviderForm />)

      await waitFor(() => {
        expect(mockCreateCredential).toHaveBeenCalledWith(
          expect.objectContaining({
            organizationId: 'org_123',
            provider_code: 'github',
            name: 'My GitHub App',
            provider_type: 'source_provider',
            active: true,
            settings: {
              credential: {
                auth_type: 'application',
                installation_id: '12345',
                setup_action: 'install',
              },
            },
          }),
          expect.any(Function),
          expect.any(Function)
        )
      })
    })

    it('should navigate to existing credential in edit mode', async () => {
      const state = btoa(
        JSON.stringify({
          provider: 'github',
          auth_type: 'application',
          organization_id: 'org_123',
          name: 'My GitHub App',
          mode: 'edit',
          credential_id: 456,
          provider_config: [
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
          ],
        })
      )

      mockSearch = `?state=${state}&installation_id=12345&setup_action=update`

      mockUpdateCredential.mockImplementation((_payload, onSuccess) => {
        onSuccess()
      })

      render(<SourceProviderForm />)

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith({
          to: '/@org_123/credentials/456',
        })
        expect(mockCreateCredential).not.toHaveBeenCalled()
      })
    })
  })

  describe('GitLab OAuth', () => {
    it('should create credential with OAuth code', async () => {
      const state = btoa(
        JSON.stringify({
          provider: 'gitlab',
          auth_type: 'oauth',
          organization_id: 'org_123',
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
        })
      )

      mockSearch = `?state=${state}&code=xyz789`

      render(<SourceProviderForm />)

      await waitFor(() => {
        expect(mockCreateCredential).toHaveBeenCalledWith(
          expect.objectContaining({
            organizationId: 'org_123',
            provider_code: 'gitlab',
            name: 'My GitLab',
            provider_type: 'source_provider',
            active: true,
            settings: {
              credential: {
                auth_type: 'oauth',
                callback_code: 'xyz789',
              },
            },
          }),
          expect.any(Function),
          expect.any(Function)
        )
      })
    })
  })

  describe('Error handling', () => {
    it('should show error when state parameter is missing', async () => {
      mockSearch = '?code=abc123'

      const { getByText } = render(<SourceProviderForm />)

      await waitFor(() => {
        expect(
          getByText('Please start from the Credentials page')
        ).toBeInTheDocument()
      })
    })

    it('should show error when state is malformed', async () => {
      mockSearch = '?state=not-valid-base64&code=abc123'

      const { getByText } = render(<SourceProviderForm />)

      await waitFor(() => {
        expect(getByText('Something went wrong')).toBeInTheDocument()
      })
    })

    it('should show error when required query param is missing', async () => {
      const state = btoa(
        JSON.stringify({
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
        })
      )

      mockSearch = `?state=${state}` // Missing 'code'

      const { getByText } = render(<SourceProviderForm />)

      await waitFor(() => {
        expect(getByText('Connection incomplete')).toBeInTheDocument()
      })
    })

    it('should show error when credential name is missing', async () => {
      const state = btoa(
        JSON.stringify({
          provider: 'github',
          auth_type: 'oauth',
          organization_id: 'org_123',
          // name is missing
          mode: 'add',
          provider_config: [
            {
              field: 'callback_code',
              query_string: 'code',
              required: true,
              type: 'string',
            },
          ],
        })
      )

      mockSearch = `?state=${state}&code=abc123`

      const { getByText } = render(<SourceProviderForm />)

      await waitFor(() => {
        expect(getByText('Credential name required')).toBeInTheDocument()
      })
    })

    it('should show error when provider returns error', async () => {
      mockSearch = '?error=access_denied&error_description=User+cancelled'

      const { getByText } = render(<SourceProviderForm />)

      await waitFor(() => {
        expect(
          getByText('Authorization cancelled or failed')
        ).toBeInTheDocument()
        expect(getByText(/access_denied/)).toBeInTheDocument()
      })
    })
  })

  describe('Navigation', () => {
    it('should navigate to credential details after creation', async () => {
      const state = btoa(
        JSON.stringify({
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
        })
      )

      mockSearch = `?state=${state}&code=abc123`

      mockCreateCredential.mockImplementation((_payload, onSuccess) => {
        onSuccess({ data: { id: 789 } })
      })

      render(<SourceProviderForm />)

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith({
          to: '/@org_123/credentials/789',
        })
      })
    })

    it('should navigate to return_to URL if provided', async () => {
      const state = btoa(
        JSON.stringify({
          provider: 'github',
          auth_type: 'oauth',
          organization_id: 'org_123',
          name: 'My GitHub',
          mode: 'add',
          return_to: '/@org_123/projects/1/environments/2',
          provider_config: [
            {
              field: 'callback_code',
              query_string: 'code',
              required: true,
              type: 'string',
            },
          ],
        })
      )

      mockSearch = `?state=${state}&code=abc123`

      mockCreateCredential.mockImplementation((_payload, onSuccess) => {
        onSuccess({ data: { id: 789 } })
      })

      render(<SourceProviderForm />)

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith({
          to: '/@org_123/projects/1/environments/2',
        })
      })
    })
  })
})
