import type React from 'react'
import { fireEvent, screen } from '@testing-library/react'
import { useAuth } from 'src/services/clerk/auth'
import useProject from 'src/services/hooks/project'
import { useProjectAPITokens } from 'src/services/hooks/projectsAPITokens'
import { render } from 'tests-utils/custom-render'

import { ApiTokensSummary } from './ApiTokensSummary'

const mockNavigate = jest.fn()

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useNavigate: () => mockNavigate,
  useParams: () => ({ projectId: '1' }),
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

jest.mock('src/hooks/useIsProjectOwner', () => ({
  useIsProjectOwner: () => ({ data: true, isLoading: false }),
}))

jest.mock('src/services/clerk/auth', () => ({
  useAuth: jest.fn(),
}))

jest.mock('src/services/hooks/project', () => ({
  __esModule: true,
  default: jest.fn(),
}))

jest.mock('src/services/hooks/projectsAPITokens', () => ({
  useProjectAPITokens: jest.fn(),
}))

const mockedUseAuth = useAuth as jest.MockedFunction<typeof useAuth>
const mockedUseProject = useProject as jest.MockedFunction<typeof useProject>
const mockedUseProjectAPITokens = useProjectAPITokens as jest.MockedFunction<
  typeof useProjectAPITokens
>

function mockToken(status: string) {
  mockedUseProjectAPITokens.mockReturnValue({
    data: [
      {
        id: 'token-1',
        name: 'ci-deploy',
        status,
        role: { id: 1, name: 'Deployer' },
        expires_at: '2026-12-21 12:00:00',
        created_at: '2026-01-01 12:00:00',
      },
    ],
    isLoading: false,
    pageCount: 1,
  } as unknown as ReturnType<typeof useProjectAPITokens>)
}

describe('ApiTokensSummary', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockedUseAuth.mockReturnValue({ isLoaded: true } as ReturnType<
      typeof useAuth
    >)
    mockedUseProject.mockReturnValue({
      data: { organization: { url_slug: 'acme' } },
    } as unknown as ReturnType<typeof useProject>)
  })

  it('navigates to the rotate page from an active token', () => {
    mockToken('active')

    render(<ApiTokensSummary />)

    const rotateButton = screen.getByRole('button', { name: /Rotate/ })
    expect(rotateButton).toBeEnabled()

    fireEvent.click(rotateButton)

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/projects/1/api-tokens/token-1/rotate',
    })
  })

  it('disables rotate for a revoked token', () => {
    mockToken('revoked')

    render(<ApiTokensSummary />)

    expect(screen.getByRole('button', { name: /Rotate/ })).toBeDisabled()
  })
})
