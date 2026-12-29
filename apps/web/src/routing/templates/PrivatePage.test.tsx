import { useStaticResourceType } from '@hooks/static'
import { useBreadcrumb } from 'src/hooks/useBreadcrumbGeneration'
import { render, screen } from 'tests-utils/custom-render'

import PrivatePage from './PrivatePage'

const mockParams = jest.fn()

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
  useLocation: () => window.location,
  useNavigate: () => jest.fn(),
  useParams: () => mockParams(),
}))
jest.mock('@hooks/static')
jest.mock('src/components/AppSidebar', () => () => null)
jest.mock('src/components/AppSidebar/MobileSidebarDrawer', () => ({
  MobileSidebarDrawer: () => null,
  SidebarMobileMenuButton: () => null,
}))
jest.mock('src/components/AppSidebar/SidebarBrandToggle', () => () => null)
jest.mock('src/components/Notifications/NotificationsPopover', () => ({
  NotificationsPopover: () => null,
}))
jest.mock('src/components/Banners/BannerUpgradePlan', () => ({
  BannerUpgradePlan: () => null,
}))
jest.mock('../../components/Header', () => () => null)
jest.mock('../wrappers/RouterNavigate/Avatar', () => () => null)
jest.mock('src/helpers/Analytics')
jest.mock('src/hooks/useBreadcrumbGeneration')
jest.mock('src/hooks/useIsOrganizationOwner', () => () => ({ data: true }))
jest.mock('src/hooks/useIsProjectOwner', () => ({
  useIsProjectOwner: () => ({ data: true }),
}))
jest.mock('src/hooks/useOrganizationContext', () => ({
  useOrganizationContext: () => ({
    hasOrganizationContext: false,
    isLoading: false,
  }),
}))
jest.mock('src/hooks/useUserPermissions', () => ({
  useUserPermissions: () => ({ isUserAllowedTo: () => true }),
}))
jest.mock('src/services/hooks/actions', () => ({ useActions: jest.fn() }))
jest.mock('src/services/hooks/user/user', () => ({
  useUser: () => ({ user: { id: 1 }, isValidating: false }),
}))

const GET_STATUS = {
  operation: 'get_status',
  operation_human_readable: 'Get Status',
}
const DEPLOY = { operation: 'deploy', operation_human_readable: 'Deploy' }
const DELETE = { operation: 'delete', operation_human_readable: 'Delete' }

const renderPage = ({
  pathname,
  params,
  submenu,
  supportedOperations,
}: {
  pathname: string
  params: Record<string, string>
  submenu: Record<string, boolean>
  supportedOperations: object[] | undefined
}) => {
  window.history.pushState({}, '', pathname)
  mockParams.mockReturnValue(params)
  ;(useStaticResourceType as jest.Mock).mockReturnValue({
    data: supportedOperations && { supported_operations: supportedOperations },
  })
  ;(useBreadcrumb as jest.Mock).mockReturnValue({
    data: {
      meta: {
        breadcrumbs: [],
        subcrumbs: [],
        breadcrumbsStyle: {},
        submenu,
      },
    },
  })

  return render(<PrivatePage>content</PrivatePage>)
}

const getActionLinks = () =>
  screen
    .queryAllByRole('link', { hidden: true })
    .map((link) => link.getAttribute('href'))

describe('PrivatePage actions', () => {
  const SERVER_URL = '/projects/1/environments/2/servers/3'
  const serverPage = {
    pathname: SERVER_URL,
    params: { projectId: '1', environmentId: '2', serverId: '3' },
    submenu: { primaryAction: true, actions: true },
  }

  it('uses the configured action of a server as its main button', async () => {
    const { user } = renderPage({
      ...serverPage,
      supportedOperations: [DELETE, DEPLOY, GET_STATUS],
    })
    await user.click(screen.getByText(/more actions/i))

    expect(getActionLinks()).toEqual([
      `${SERVER_URL}/get-status`,
      `${SERVER_URL}/deploy`,
      `${SERVER_URL}/actions`,
    ])
  })

  it('links to the action history of a resource without actions', () => {
    renderPage({ ...serverPage, supportedOperations: [DELETE] })

    expect(getActionLinks()).toEqual([`${SERVER_URL}/actions`])
    expect(screen.queryByText(/deploy/i)).not.toBeInTheDocument()
  })

  it('runs the actions of the parent resource from a pipeline page', () => {
    const applicationUrl = '/projects/1/environments/2/applications/3'
    renderPage({
      pathname: `${applicationUrl}/pipelines/4`,
      params: { applicationId: '3', pipelineId: '4' },
      submenu: { primaryAction: true, actions: true },
      supportedOperations: [DEPLOY],
    })

    expect(getActionLinks()).toEqual([
      `${applicationUrl}/deploy`,
      `${applicationUrl}/actions`,
    ])
  })

  it('keeps a single action in the menu of a page without a main button', async () => {
    const { user } = renderPage({
      pathname: '/@acme/credentials/5',
      params: { urlSlug: 'acme', credentialId: '5' },
      submenu: { actions: true },
      supportedOperations: [GET_STATUS],
    })
    await user.click(screen.getByText(/more actions/i))

    expect(getActionLinks()).toEqual([
      '/@acme/credentials/5/get-status',
      '/@acme/credentials/5/actions',
    ])
  })
})
