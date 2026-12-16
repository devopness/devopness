import { useLocation } from '@tanstack/react-router'
import { render } from 'tests-utils/custom-render'
import { useAuth } from 'src/services/clerk/auth'
import useProject from 'src/services/hooks/project'
import { Redirect } from 'src/utils/routerRedirect'

import { Route, RouteComponent } from '.'

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useLocation: jest.fn(),
}))

jest.mock('src/services/clerk/auth', () => ({
  useAuth: jest.fn(),
}))

jest.mock('src/services/hooks/project', () => ({
  __esModule: true,
  default: jest.fn(),
}))

jest.mock('src/utils/routerRedirect', () => ({
  Redirect: jest.fn(() => null),
}))

const mockUseLocation = useLocation as jest.MockedFunction<typeof useLocation>
const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>
const mockUseProject = useProject as jest.MockedFunction<typeof useProject>
const mockRedirect = Redirect as jest.MockedFunction<typeof Redirect>

describe('project credential add route', () => {
  it('keeps provider and returnTo when redirecting to the organization route', () => {
    jest.spyOn(Route, 'useParams').mockReturnValue({
      projectId: 42,
      environmentId: 7,
    })
    mockUseAuth.mockReturnValue({ isLoaded: true } as ReturnType<
      typeof useAuth
    >)
    mockUseProject.mockReturnValue({
      data: { organization: { url_slug: 'devopness-dev' } },
      isLoading: false,
    } as ReturnType<typeof useProject>)
    mockUseLocation.mockReturnValue({
      search: {
        provider: 'gcp',
        returnTo: '/projects/42/environments/7/applications/add',
      },
    } as ReturnType<typeof useLocation>)

    render(<RouteComponent />)

    expect(mockRedirect.mock.calls[0][0]).toEqual({
      to: '/@devopness-dev/credentials/add',
      search: {
        provider: 'gcp',
        returnTo: '/projects/42/environments/7/applications/add',
      },
      replace: true,
    })
  })
})
