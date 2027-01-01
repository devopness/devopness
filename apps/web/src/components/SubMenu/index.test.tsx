import { render, screen } from 'tests-utils/custom-render'

import type { ActionButtonsProps } from '.'
import { DesktopButtons } from './DesktopButton'
import { MobileButton } from './MobileButton'

// The shared test setup renders `Link` as an anchor without `href`, which hides
// where each action leads and is not exposed as a link
jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}))

const RESOURCE_URL = '/projects/1/environments/2/servers/3'

const DEPLOY = { label: 'Deploy', name: 'deploy' }
const GET_STATUS = { label: 'Get Status', name: 'get-status' }
const RESTART = { label: 'Restart', name: 'restart' }

const COMMON_PROPS = {
  navigateButtons: undefined,
  handleClick: jest.fn(),
  navigate: jest.fn(),
  navigateUrl: (action: unknown) => `${RESOURCE_URL}/${String(action)}`,
}

const renderDesktop = (props: ActionButtonsProps) => {
  const { user } = render(
    <DesktopButtons
      {...COMMON_PROPS}
      {...props}
      isShowActionsDivider={false}
    />
  )

  return user
}

const renderMobile = async (props: ActionButtonsProps) => {
  const { user } = render(
    <MobileButton
      {...COMMON_PROPS}
      {...props}
    />
  )
  // The button that opens the mobile menu is hidden at the width of jsdom
  await user.click(screen.getByRole('button', { hidden: true }))

  return user
}

// An open menu hides the rest of the page from the accessibility tree
const getLinks = () =>
  screen
    .queryAllByRole('link', { hidden: true })
    .map((link) => [
      link.textContent?.toLowerCase(),
      link.getAttribute('href')?.replace(`${RESOURCE_URL}/`, ''),
    ])

describe.each([
  ['desktop', renderDesktop],
  ['mobile', renderMobile],
])('SubMenu actions on %s', (_layout, renderActions) => {
  it('links straight to the action history when there is no action', async () => {
    await renderActions({ actions: { enable: true } })

    expect(getLinks()).toEqual([['actions', 'actions']])
    expect(screen.queryByText(/more actions/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/deploy/i)).not.toBeInTheDocument()
  })

  it('shows a single action as the main button, without a dropdown', async () => {
    await renderActions({
      primaryAction: GET_STATUS,
      actions: { enable: true },
    })

    expect(getLinks()).toEqual([
      ['get status', 'get-status'],
      ['actions', 'actions'],
    ])
    expect(screen.queryByText(/more actions/i)).not.toBeInTheDocument()
  })

  it('keeps the other actions and the history in the dropdown', async () => {
    const user = await renderActions({
      primaryAction: GET_STATUS,
      actions: { enable: true, operations: [DEPLOY, RESTART] },
    })

    await user.click(screen.getByText(/more actions/i))

    expect(getLinks()).toEqual([
      ['get status', 'get-status'],
      ['deploy', 'deploy'],
      ['restart', 'restart'],
      ['view previous actions', 'actions'],
    ])
  })

  it('shows only the dropdown when several actions have no main one', async () => {
    const user = await renderActions({
      actions: { enable: true, operations: [GET_STATUS, RESTART] },
    })

    await user.click(screen.getByText(/more actions/i))

    expect(getLinks()).toEqual([
      ['get status', 'get-status'],
      ['restart', 'restart'],
      ['view previous actions', 'actions'],
    ])
    expect(screen.queryByText(/deploy/i)).not.toBeInTheDocument()
  })

  it('disables the main button and explains why when it has errors', async () => {
    const message = 'Only users with required permissions can manage.'
    await renderActions({ primaryAction: { ...DEPLOY, errors: { message } } })

    expect(screen.getByText(/deploy/i).closest('button')).toBeDisabled()
    expect(screen.getByLabelText(message)).toBeInTheDocument()
    expect(getLinks()).toEqual([])
  })
})
