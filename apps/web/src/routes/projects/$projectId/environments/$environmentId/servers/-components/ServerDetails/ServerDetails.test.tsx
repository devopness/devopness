import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { http, HttpResponse } from 'msw'
import { parseParams } from 'src/constants/params'
import { SWRConfig } from 'swr'
import { render, screen, within } from 'tests-utils/custom-render'
import { buildMockUrl } from 'tests-utils/msw/buildMockUrl'
import { serverResponseAWSMock } from 'tests-utils/msw/servers/responseMocks'
import server from 'tests-utils/server'

import { ServerDetails } from '.'

jest.unmock('@tanstack/react-router')

const serverPath = '/projects/1/environments/2/servers/2/'
const serverDetails = {
  ...serverResponseAWSMock,
  os_version_code: null,
}
// The shared resource table debounces its loading state after the API responds.
const tableWait = { timeout: 3000 }

const renderServerDetails = (hash = '') => {
  const root = createRootRoute()
  const details = createRoute({
    getParentRoute: () => root,
    path: '/projects/$projectId/environments/$environmentId/servers/$serverId/',
    component: ServerDetails,
    params: { parse: parseParams },
  })
  const history = createMemoryHistory({
    initialEntries: [serverPath + hash],
  })
  const router = createRouter({
    routeTree: root.addChildren([details]),
    history,
  })
  const { user } = render(
    <SWRConfig value={{ provider: () => new Map() }}>
      <RouterProvider router={router} />
    </SWRConfig>
  )

  return { history, user }
}

describe('ServerDetails', () => {
  beforeEach(() => {
    jest.spyOn(window, 'scrollTo').mockImplementation(() => {})
    server.use(
      http.get(buildMockUrl('resource-links/server/2/parent'), () =>
        HttpResponse.json([])
      ),
      http.get(buildMockUrl('resource-links/server/2/child'), ({ request }) => {
        const type = new URL(request.url).searchParams.get(
          'linked_resource_type'
        )
        const name = type === 'virtual-host' ? 'example.test' : 'Allow HTTPS'

        return HttpResponse.json([
          {
            resource_type: type,
            linked_resource_data: { id: 7, name },
          },
        ])
      })
    )
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders the overview skeleton and keeps a tab selected while server details load', async () => {
    const response = Promise.withResolvers<void>()
    server.use(
      http.get(buildMockUrl('servers/2'), async () => {
        await response.promise
        return HttpResponse.json(serverDetails)
      })
    )
    const { user } = renderServerDetails()

    try {
      const tab = await screen.findByRole('tab', { name: 'Network Rules' })
      for (const name of ['Instance', 'Networking and access', 'Activity']) {
        const card = screen.getByRole('heading', { name }).closest('section')!
        expect(within(card).getAllByTestId('skeleton').length).toBeGreaterThan(
          0
        )
      }
      expect(screen.getByRole('tab', { name: 'Applications' })).toHaveAttribute(
        'aria-selected',
        'true'
      )

      await user.click(tab)

      expect(
        screen.getByRole('tabpanel', { name: 'Network Rules' })
      ).toHaveAttribute('aria-busy', 'true')
    } finally {
      response.resolve()
    }

    expect(await screen.findByText(serverDetails.name)).toBeVisible()
    const panel = screen.getByRole('tabpanel', { name: 'Network Rules' })
    expect(
      await within(panel).findByRole('link', { name: 'Allow HTTPS' }, tableWait)
    ).toBeVisible()
    expect(screen.getByRole('tab', { name: 'Network Rules' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
  })

  it('opens the resource from the URL hash and updates the hash when switching tabs', async () => {
    server.use(
      http.get(buildMockUrl('servers/2'), () =>
        HttpResponse.json(serverDetails)
      )
    )
    const { history, user } = renderServerDetails('#virtual-hosts')

    const virtualHosts = await screen.findByRole('tabpanel', {
      name: 'Virtual Hosts',
    })
    expect(
      await within(virtualHosts).findByRole(
        'link',
        { name: 'example.test' },
        tableWait
      )
    ).toBeVisible()

    await user.click(screen.getByRole('tab', { name: 'Network Rules' }))

    const networkRules = await screen.findByRole('tabpanel', {
      name: 'Network Rules',
    })
    expect(
      await within(networkRules).findByRole(
        'link',
        { name: 'Allow HTTPS' },
        tableWait
      )
    ).toBeVisible()
    expect(history.location.hash).toBe('#network-rules')
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Network Rules')
    expect(
      screen.queryByRole('link', { name: 'example.test' })
    ).not.toBeInTheDocument()
  })
})
