import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'

import { applyServiceUnavailableBreadcrumb, useBreadcrumbCore } from '.'

const routeVariations = [
  {
    route: '/profile/billing',
    subcrumbLabel: 'Billing and usage',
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
          connectedApp: undefined,
          clientId: undefined,
          environment: undefined,
          profile: undefined,
          action: undefined,
          variable: undefined,
          member: undefined,
          network: undefined,
          subnet: undefined,
          resource: undefined,
          pipeline: undefined,
          pipelineStep: undefined,
          userUrls: undefined,
          isProjectOwner: true,
          navigate: jest.fn(),
          supportedOperations: [],
          windowInstance: mockWindowInstance,
          organization: undefined,
        })
      )

      expect(current.isLoading).toEqual(false)
      expect(current.data?.meta.subcrumbs.at(0)?.label).toEqual(subcrumbLabel)
    }
  )
})

describe('applyServiceUnavailableBreadcrumb', () => {
  it('shows Service unavailable when breadcrumb data never loaded', () => {
    const result = applyServiceUnavailableBreadcrumb({
      data: undefined,
      isLoading: true,
    })

    expect(result.isLoading).toBe(false)
    expect(result.data?.meta.breadcrumbs).toEqual([
      expect.objectContaining({ label: 'Service unavailable' }),
    ])
  })

  it('replaces existing crumbs without waiting for extra fetches', () => {
    const result = applyServiceUnavailableBreadcrumb({
      data: {
        regex: '^/organizations[/]?$',
        meta: {
          breadcrumbs: [
            { label: 'Organizations', list: [], onClick: () => {} },
          ],
          subcrumbs: [{ label: 'All organizations', list: [] }],
          breadcrumbsStyle: {
            borderColor: '#000',
            backgroundColor: '#fff',
          },
        },
      },
      isLoading: false,
    })

    expect(result.data?.meta.breadcrumbs).toEqual([
      expect.objectContaining({ label: 'Service unavailable' }),
    ])
  })
})
