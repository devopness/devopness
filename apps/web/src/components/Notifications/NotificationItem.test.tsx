import { render, screen } from 'tests-utils/custom-render'

import { NotificationItem } from './NotificationItem'
import { makeFeedAction } from './testFixtures'

const baseAction = makeFeedAction()

describe('NotificationItem', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date('2026-07-15T12:00:00.000Z'))
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('renders the operation, resource name and status', () => {
    render(<NotificationItem action={baseAction} />)

    expect(screen.getByText('Deploy')).toBeInTheDocument()
    expect(screen.getByText('my-api')).toBeInTheDocument()
    expect(screen.getByText('Failed')).toBeInTheDocument()
  })

  it('links to the action permalink', () => {
    render(<NotificationItem action={baseAction} />)

    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      'https://app.devopness.com/actions/1'
    )
  })

  it('renders relative time for when the action was created', () => {
    render(<NotificationItem action={baseAction} />)

    expect(screen.getByText('30 minutes ago')).toBeInTheDocument()
  })

  it('shows environment and project context when both are present', () => {
    const action = makeFeedAction({
      environment: { name: 'production' } as never,
      project: { name: 'devopness-core' } as never,
    })

    render(<NotificationItem action={action} />)

    expect(screen.getByText('production · devopness-core')).toBeInTheDocument()
  })

  it('omits the context row when environment and project are both absent', () => {
    render(<NotificationItem action={baseAction} />)

    expect(screen.queryByText(/·/)).not.toBeInTheDocument()
  })

  it('renders only the project when environment is absent', () => {
    const action = makeFeedAction({
      environment: null,
      project: { name: 'devopness-core' } as never,
    })

    render(<NotificationItem action={action} />)

    expect(screen.getByText('devopness-core')).toBeInTheDocument()
  })

  it('renders only the environment when project is absent', () => {
    const action = makeFeedAction({
      environment: { name: 'production' } as never,
      project: null,
    })

    render(<NotificationItem action={action} />)

    expect(screen.getByText('production')).toBeInTheDocument()
  })

  it('mutes non-failed actions, unlike failed ones', () => {
    const inProgressAction = makeFeedAction({
      status: 'in-progress' as never,
      status_human_readable: 'In progress',
    })

    const { rerender } = render(<NotificationItem action={baseAction} />)
    expect(screen.getByRole('link')).toHaveStyle({ opacity: '1' })

    rerender(<NotificationItem action={inProgressAction} />)
    expect(screen.getByText('In progress')).toBeInTheDocument()
    expect(screen.getByRole('link')).toHaveStyle({ opacity: '0.55' })
  })

  it('renders the resource name without an icon when the resource type has no icon mapping', () => {
    const action = makeFeedAction({
      resource: { type: 'unknown-type', data: { name: 'my-api' } } as never,
    })

    render(<NotificationItem action={action} />)

    expect(screen.getByText('my-api')).toBeInTheDocument()
  })

  it('omits the resource name/icon group entirely when the resource has no name', () => {
    const action = makeFeedAction({
      resource: { type: 'application', data: {} } as never,
    })

    render(<NotificationItem action={action} />)

    expect(screen.getByText('Deploy')).toBeInTheDocument()
    expect(screen.queryByText('my-api')).not.toBeInTheDocument()
  })
})
