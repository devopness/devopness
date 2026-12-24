import type { ReactNode } from 'react'
import { fireEvent, render, screen } from 'tests-utils/custom-render'

import { DeployGuide } from './index'

const useOrganizationContextMock = jest.fn()
const useProjectsMock = jest.fn()
const useEnvironmentsMock = jest.fn()
const useApplicationsMock = jest.fn()

jest.mock('@tanstack/react-router', () => {
  const actual = jest.requireActual('@tanstack/react-router')

  return {
    ...actual,
    Link: ({ children, to, ...props }: { children: ReactNode; to: string }) => (
      <a
        href={typeof to === 'string' ? to : ''}
        {...props}
      >
        {children}
      </a>
    ),
  }
})

jest.mock('src/hooks/useOrganizationContext', () => ({
  useOrganizationContext: () => useOrganizationContextMock(),
}))

jest.mock('src/services/hooks/projects', () => ({
  useProjects: (props: unknown) => useProjectsMock(props),
}))

jest.mock('src/services/hooks/environments', () => ({
  useEnvironments: (props: unknown) => useEnvironmentsMock(props),
}))

jest.mock('src/services/hooks/applications', () => ({
  useApplications: (props: unknown) => useApplicationsMock(props),
}))

describe('DeployGuide', () => {
  beforeEach(() => {
    localStorage.clear()
    useOrganizationContextMock.mockReturnValue({
      hasOrganizationContext: true,
      isLoading: false,
      urlSlug: 'devopness-dev',
    })
    useProjectsMock.mockReturnValue({ data: [{ id: 42 }] })
    useEnvironmentsMock.mockReturnValue({ data: [{ id: 7 }] })
  })

  it('shows the create application banner when there are no applications yet', () => {
    useApplicationsMock.mockReturnValue({ data: [], pageCount: 0 })

    render(
      <DeployGuide
        collapsed={false}
        hasOrganizationContext={true}
        isLoadingOrganizationContext={false}
        urlSlug="devopness-dev"
      />
    )

    expect(
      screen.getByRole('heading', { name: 'Create your first application' })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute(
      'href',
      '/projects/42/environments/7/applications/add'
    )
  })

  it('shows the deploy banner when applications exist but none has a live deployment', () => {
    useApplicationsMock.mockReturnValue({
      data: [{ id: 11, last_deployments: { live: null } }],
      pageCount: 1,
    })

    render(
      <DeployGuide
        collapsed={false}
        hasOrganizationContext={true}
        isLoadingOrganizationContext={false}
        urlSlug="devopness-dev"
      />
    )

    expect(
      screen.getByRole('heading', { name: 'Deploy your first application' })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute(
      'href',
      '/projects/42/environments/7/applications/11/deployments'
    )
  })

  it('shows the deploy banner and links to the applications list when there are multiple applications', () => {
    useApplicationsMock.mockReturnValue({
      data: [
        { id: 11, last_deployments: { live: null } },
        { id: 12, last_deployments: { live: null } },
      ],
      pageCount: 2,
    })

    render(
      <DeployGuide
        collapsed={false}
        hasOrganizationContext={true}
        isLoadingOrganizationContext={false}
        urlSlug="devopness-dev"
      />
    )

    expect(
      screen.getByRole('heading', { name: 'Deploy your first application' })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute(
      'href',
      '/projects/42/environments/7/applications'
    )
  })

  it('stays hidden when the sidebar is collapsed', () => {
    useApplicationsMock.mockReturnValue({ data: [], pageCount: 0 })

    render(
      <DeployGuide
        collapsed={true}
        hasOrganizationContext={true}
        isLoadingOrganizationContext={false}
        urlSlug="devopness-dev"
      />
    )

    expect(
      screen.queryByRole('heading', { name: 'Create your first application' })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Deploy your first application' })
    ).not.toBeInTheDocument()
  })

  it('can be dismissed and stores the dismissed state', () => {
    useApplicationsMock.mockReturnValue({ data: [], pageCount: 0 })

    render(
      <DeployGuide
        collapsed={false}
        hasOrganizationContext={true}
        isLoadingOrganizationContext={false}
        urlSlug="devopness-dev"
      />
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Dismiss deploy guide' })
    )

    expect(
      screen.queryByRole('heading', { name: 'Create your first application' })
    ).not.toBeInTheDocument()
    expect(
      localStorage.getItem(
        'sidebar:deploy-guide:dismissed:devopness-dev:create'
      )
    ).toBe('true')
  })

  it('stays hidden while the required data is still loading', () => {
    useProjectsMock.mockReturnValue({ data: [], isLoading: true })
    useEnvironmentsMock.mockReturnValue({ data: [], isLoading: false })
    useApplicationsMock.mockReturnValue({ data: [], isLoading: false })

    render(
      <DeployGuide
        collapsed={false}
        hasOrganizationContext={true}
        isLoadingOrganizationContext={false}
        urlSlug="devopness-dev"
      />
    )

    expect(
      screen.queryByRole('heading', { name: 'Create your first application' })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Deploy your first application' })
    ).not.toBeInTheDocument()
  })

  it('stays hidden when no organization is selected', () => {
    useOrganizationContextMock.mockReturnValue({
      hasOrganizationContext: false,
      isLoading: false,
      urlSlug: undefined,
    })
    useProjectsMock.mockReturnValue({ data: [], isLoading: false })
    useEnvironmentsMock.mockReturnValue({ data: [], isLoading: false })
    useApplicationsMock.mockReturnValue({ data: [], isLoading: false })

    render(
      <DeployGuide
        collapsed={false}
        hasOrganizationContext={false}
        isLoadingOrganizationContext={false}
        urlSlug={undefined}
      />
    )

    expect(
      screen.queryByRole('heading', { name: 'Create your first application' })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Deploy your first application' })
    ).not.toBeInTheDocument()
  })

  it('stays hidden when the first application already has a live deployment', () => {
    useApplicationsMock.mockReturnValue({
      data: [{ id: 11, last_deployments: { live: { id: 99 } } }],
      pageCount: 1,
    })

    render(
      <DeployGuide
        collapsed={false}
        hasOrganizationContext={true}
        isLoadingOrganizationContext={false}
        urlSlug="devopness-dev"
      />
    )

    expect(
      screen.queryByRole('heading', { name: 'Create your first application' })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Deploy your first application' })
    ).not.toBeInTheDocument()
  })
})
