import React from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { render, screen, waitFor } from 'tests-utils/custom-render'

import { CredentialForm } from '.'

/**
 * `useLocation` is where the form reads the `?provider=` query param from.
 * The global setup only mocks `useNavigate`, so we re-mock the router module
 * here to control `search` per test.
 */
const mockUseLocation = jest.fn()

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useNavigate: () => jest.fn(),
  useLocation: () => mockUseLocation(),
  Link: (props: any) => React.createElement('a', props),
}))

/**
 * The static credential options drive the list of provider cards. We control
 * them directly so we can simulate both "already cached" and "loads after
 * first render" scenarios without MSW timing.
 */
const mockUseStaticCredential = jest.fn()

jest.mock('@hooks/static', () => ({
  ...jest.requireActual('@hooks/static'),
  useStaticCredential: () => mockUseStaticCredential(),
}))

// Data hooks that would otherwise hit the network once a provider is selected.
jest.mock('src/services/hooks/credentials', () => ({
  ...jest.requireActual('src/services/hooks/credentials'),
  useCredential: () => ({
    data: undefined,
    create: jest.fn(),
    update: jest.fn(),
    isMutating: false,
    isLoading: false,
  }),
}))

jest.mock(
  'src/services/hooks/credentials/organizationCredentialSettings',
  () => ({
    ...jest.requireActual(
      'src/services/hooks/credentials/organizationCredentialSettings'
    ),
    useOrganizationCredentialSettings: () => ({
      data: undefined,
      isLoading: false,
      isValidating: false,
      isError: undefined,
      credentialCloudService: undefined,
    }),
  })
)

const ORGANIZATION_ID = 'devopness-dev'

const SUPPORTED_PROVIDERS = [
  { code: 'aws', name: 'AWS', type: 'cloud_provider' },
  { code: 'gcp', name: 'Google Cloud', type: 'cloud_provider' },
  { code: 'digitalocean', name: 'DigitalOcean', type: 'cloud_provider' },
  { code: 'github', name: 'GitHub', type: 'source_provider' },
  // Must be filtered out of the provider cards by the form
  {
    code: SdkModels.StaticCloudProviderCode.SelfHosted,
    name: 'Self-hosted',
    type: 'cloud_provider',
  },
]

const staticCredentialLoaded = {
  data: { supported_providers: SUPPORTED_PROVIDERS },
  isLoading: false,
  isError: undefined,
  isValidating: false,
}

const staticCredentialLoading = {
  data: undefined,
  isLoading: true,
  isError: undefined,
  isValidating: true,
}

const setSearch = (search: Record<string, unknown> = {}) => {
  mockUseLocation.mockReturnValue({ search })
}

const renderAddForm = () =>
  render(
    <CredentialForm
      organizationId={ORGANIZATION_ID}
      mode="add"
    />
  )

const getProviderRadio = (label: string | RegExp) =>
  screen.getByRole('radio', { name: label })

const getAllProviderRadios = () => screen.getAllByRole('radio')

describe('CredentialForm - provider pre-selection from `?provider=` query param', () => {
  beforeEach(() => {
    mockUseStaticCredential.mockReturnValue(staticCredentialLoaded)
  })

  it('renders provider cards without any selection when no `provider` param is given', async () => {
    setSearch()

    renderAddForm()

    await waitFor(() => {
      expect(getProviderRadio(/google cloud/i)).toBeInTheDocument()
    })

    getAllProviderRadios().forEach((radio) => {
      expect(radio).not.toBeChecked()
    })
  })

  it('does not render the self-hosted provider as an option', async () => {
    setSearch()

    renderAddForm()

    await waitFor(() => {
      expect(getProviderRadio(/google cloud/i)).toBeInTheDocument()
    })

    expect(
      screen.queryByRole('radio', { name: /self-hosted/i })
    ).not.toBeInTheDocument()
  })

  it.each([
    ['provider code', 'gcp', /google cloud/i],
    ['display-name slug', 'google-cloud', /google cloud/i],
    ['uppercase provider code', 'AWS', /^aws$/i],
    ['mixed-case display-name slug', 'Digital-Ocean', /digitalocean/i],
    ['source provider code', 'github', /github/i],
  ])(
    'pre-selects the matching provider when given a %s (`?provider=%s`)',
    async (_description, providerParam, expectedLabel) => {
      setSearch({ provider: providerParam })

      renderAddForm()

      await waitFor(() => {
        expect(getProviderRadio(expectedLabel)).toBeChecked()
      })

      const checkedRadios = getAllProviderRadios().filter(
        (radio) => (radio as HTMLInputElement).checked
      )
      expect(checkedRadios).toHaveLength(1)
    }
  )

  it('leaves every provider unselected when the `provider` param does not match any supported provider', async () => {
    setSearch({ provider: 'not-a-real-provider' })

    renderAddForm()

    await waitFor(() => {
      expect(getProviderRadio(/google cloud/i)).toBeInTheDocument()
    })

    getAllProviderRadios().forEach((radio) => {
      expect(radio).not.toBeChecked()
    })
  })

  it.each([
    ['number', 123],
    ['boolean', true],
    ['array', ['gcp', 'aws']],
    ['object', { code: 'gcp' }],
  ])(
    'ignores a non-string `provider` param without crashing (%s)',
    async (_description, providerParam) => {
      // TanStack Router can parse `?provider=123` / `?provider=true` into
      // non-string values; the form must ignore them instead of throwing.
      setSearch({ provider: providerParam })

      renderAddForm()

      await waitFor(() => {
        expect(getProviderRadio(/google cloud/i)).toBeInTheDocument()
      })

      getAllProviderRadios().forEach((radio) => {
        expect(radio).not.toBeChecked()
      })
    }
  )

  it('does not pre-select the filtered-out self-hosted provider even if requested', async () => {
    setSearch({ provider: SdkModels.StaticCloudProviderCode.SelfHosted })

    renderAddForm()

    await waitFor(() => {
      expect(getProviderRadio(/google cloud/i)).toBeInTheDocument()
    })

    getAllProviderRadios().forEach((radio) => {
      expect(radio).not.toBeChecked()
    })
  })

  it('pre-selects the provider when the static provider list finishes loading after the first render (cold page load)', async () => {
    // Regression: previously the param was only applied via `defaultValues` /
    // a mount-only effect, so on a cold load (providers not cached yet) the
    // selection was silently skipped.
    setSearch({ provider: 'google-cloud' })
    mockUseStaticCredential.mockReturnValue(staticCredentialLoading)

    const { rerender } = renderAddForm()

    expect(screen.queryAllByRole('radio')).toHaveLength(0)

    mockUseStaticCredential.mockReturnValue(staticCredentialLoaded)
    rerender(
      <CredentialForm
        organizationId={ORGANIZATION_ID}
        mode="add"
      />
    )

    await waitFor(() => {
      expect(getProviderRadio(/google cloud/i)).toBeChecked()
    })

    expect(getProviderRadio(/^aws$/i)).not.toBeChecked()
    expect(getProviderRadio(/digitalocean/i)).not.toBeChecked()
    expect(getProviderRadio(/github/i)).not.toBeChecked()
  })

  it('still allows the user to pick a different provider after pre-selection', async () => {
    setSearch({ provider: 'gcp' })

    const { user } = renderAddForm()

    await waitFor(() => {
      expect(getProviderRadio(/google cloud/i)).toBeChecked()
    })

    await user.click(getProviderRadio(/^aws$/i))

    await waitFor(() => {
      expect(getProviderRadio(/^aws$/i)).toBeChecked()
    })
    expect(getProviderRadio(/google cloud/i)).not.toBeChecked()
  })
})
