import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react-hooks'

import { useBreadcrumbCore } from '.'

const routeVariations = [
  {
    route: '/profile/billing',
    subcrumbLabel: 'Subscription plan',
  },
  {
    route: '/profile/teams/invitations',
    subcrumbLabel: 'Invitations',
  },
]

describe('useBreadcrumbCore', () => {
  it.each(routeVariations)(
    'Should be able to return breadcrumb if route is $route',
    async ({ route, subcrumbLabel }) => {
      const mockWindowInstance = {
        ...window,
        location: {
          ...window.location,
          href: `http://127.0.0.1${route}`,
          pathname: route,
        },
      } as unknown as Window

      const {
        result: { current },
      } = renderHook(() =>
        useBreadcrumbCore({
          params: {},
          project: undefined,
          projectToken: undefined,
          userToken: undefined,
          environment: undefined,
          profile: undefined,
          variable: undefined,
          member: undefined,
          resource: undefined,
          pipeline: undefined,
          pipelineStep: undefined,
          userUrls: undefined,
          isProjectOwner: true,
          navigate: jest.fn(),
          supportedOperations: [],
          windowInstance: mockWindowInstance,
        })
      )

      expect(current.isLoading).toEqual(false)
      expect(current.data?.meta.subcrumbs.at(0)?.label).toEqual(subcrumbLabel)
    }
  )
})
