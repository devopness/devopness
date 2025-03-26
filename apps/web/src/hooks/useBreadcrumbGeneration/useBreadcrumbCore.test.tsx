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
  let originalWindowLocation = window.location

  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      enumerable: true,
      value: new URL(window.location.href),
    })
  })

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      enumerable: true,
      value: originalWindowLocation,
    })
  })

  it.each(routeVariations)(
    'Should be able to return breadcrumb if route is $route',
    async ({ route, subcrumbLabel }) => {
      window.location.href = new URL(route, 'http://127.0.0.1').href

      const {
        result: { current },
      } = renderHook(() =>
        useBreadcrumbCore({
          params: {},
          project: undefined,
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
        })
      )

      expect(current.isLoading).toEqual(false)
      expect(current.data?.meta.subcrumbs.at(0)?.label).toEqual(subcrumbLabel)
    }
  )
})
