import { render, screen } from 'tests-utils/custom-render'
import '@testing-library/jest-dom'
import { useLocation } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import NoLinkedCredentialInfoBanner from './NoLinkedCredentialInfoBanner'

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
}))
jest.mock('src/components/NavigationLink', () => ({
  __esModule: true,
  default: ({ children, to }: { children: ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}))

const useLocationMock = useLocation as jest.Mock

describe('NoLinkedCredentialInfoBanner', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    useLocationMock.mockReturnValue({
      pathname:
        '/projects/1/environments/2/applications/add',
    })

    window.history.pushState(
      {},
      '',
      '/projects/1/environments/2/applications/add?linked-resource-type=server&linked-resource-id=123'
    )
  })

  it('preserves the source query params in returnTo for both actions', () => {
    render(
      <NoLinkedCredentialInfoBanner
        providerCode="aws"
        providerName="AWS"
        organizationSlug="devopness"
        projectId={1}
        environmentId={2}
        resourceType="server"
        shouldShow
      />
    )

    const encodedReturnTo = encodeURIComponent(
      '/projects/1/environments/2/applications/add?linked-resource-type=server&linked-resource-id=123'
    )

    expect(
      screen.getByRole('link', { name: /create a new credential/i })
    ).toHaveAttribute(
      'href',
      `/@devopness/credentials/add?provider=aws&returnTo=${encodedReturnTo}`
    )
    expect(
      screen.getByRole('link', { name: /link an existing one/i })
    ).toHaveAttribute(
      'href',
      `/projects/1/environments/2/credentials/link?returnTo=${encodedReturnTo}`
    )
  })
})
