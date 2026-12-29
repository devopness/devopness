import type React from 'react'
import { fireEvent, screen } from '@testing-library/react'
import { useUserTokens } from 'src/services/hooks/user'
import { render } from 'tests-utils/custom-render'

import { PersonalAccessTokensSummary } from './Summary'

const mockNavigate = jest.fn()

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useNavigate: () => mockNavigate,
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}))

jest.mock('@mui/material', () => ({
  ...jest.requireActual('@mui/material'),
  useMediaQuery: () => false,
}))

jest.mock('src/components/NavigationLink', () => ({
  __esModule: true,
  default: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}))

jest.mock('src/hooks/usePagination', () => ({
  __esModule: true,
  default: () => ({
    pagination: {},
    currentPage: 1,
    setPageCount: jest.fn(),
  }),
}))

jest.mock('src/services/hooks/user', () => ({
  useUserTokens: jest.fn(),
}))

const mockedUseUserTokens = useUserTokens as jest.MockedFunction<
  typeof useUserTokens
>

function mockToken(status: string) {
  mockedUseUserTokens.mockReturnValue({
    data: [
      {
        id: 'token-1',
        name: 'ci-deploy',
        status,
        expires_at: '2026-12-21 12:00:00',
        created_at: '2026-01-01 12:00:00',
      },
    ],
    isLoading: false,
    pageCount: 1,
  } as unknown as ReturnType<typeof useUserTokens>)
}

describe('PersonalAccessTokensSummary', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('navigates to the rotate page from an active token', () => {
    mockToken('active')

    render(<PersonalAccessTokensSummary />)

    const rotateButton = screen.getByRole('button', { name: /Rotate/ })
    expect(rotateButton).toBeEnabled()

    fireEvent.click(rotateButton)

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/profile/personal-access-tokens/token-1/rotate',
    })
  })

  it('disables rotate for a revoked token', () => {
    mockToken('revoked')

    render(<PersonalAccessTokensSummary />)

    expect(screen.getByRole('button', { name: /Rotate/ })).toBeDisabled()
  })
})
