import { render } from '@testing-library/react'
import { useNavigate } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useOrganizationContext } from 'src/hooks/useOrganizationContext'

import OrganizationSwitcher from './OrganizationSwitcher'

jest.mock('@tanstack/react-router', () => ({
  useNavigate: jest.fn(),
}))

jest.mock('@devopness/ui-react', () => ({
  Dropdown: ({ content }: { content: ReactNode }) => <>{content}</>,
  IconComponent: ({ name }: { name: string }) => <span>{name}</span>,
  Tooltip: ({ children }: { children: ReactNode }) => <>{children}</>,
}))

jest.mock('src/hooks/useOrganizationContext', () => ({
  useOrganizationContext: jest.fn(),
}))

jest.mock('src/constants/resourceTypes', () => ({
  resourceTypeToColor: { organization: 'organization' },
  resourceTypeToIcon: { organization: 'organization' },
}))

jest.mock('src/helpers/Analytics', () => ({
  Analytics: { trackActionEvent: jest.fn() },
}))

jest.mock('src/helpers/theme', () => ({
  getColor: () => '#000',
}))

jest.mock('./styled', () => ({
  OrganizationSwitcherChevron: ({ children }: { children: ReactNode }) => <>{children}</>,
  OrganizationSwitcherLabel: ({ children }: { children: ReactNode }) => <>{children}</>,
  OrganizationSwitcherRoot: ({ children }: { children: ReactNode }) => <>{children}</>,
  OrganizationSwitcherTrigger: ({ children }: { children: ReactNode }) => <button>{children}</button>,
}))

const useNavigateMock = useNavigate as jest.MockedFunction<typeof useNavigate>
const useOrganizationContextMock =
  useOrganizationContext as jest.MockedFunction<typeof useOrganizationContext>

describe('OrganizationSwitcher', () => {
  beforeEach(() => {
    useNavigateMock.mockReturnValue(jest.fn())
    useOrganizationContextMock.mockReturnValue({
      urlSlug: 'acme',
      organization: { name: 'Acme' },
      organizations: [],
      isLoading: false,
      isLoadingOrganizations: false,
      hasOrganizationContext: true,
    } as never)
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('requests more organizations for the sidebar dropdown', () => {
    render(
      <OrganizationSwitcher collapsed={false} />
    )

    expect(useOrganizationContextMock).toHaveBeenCalledWith({
      organizationsPerPage: 100,
    })
  })
})
