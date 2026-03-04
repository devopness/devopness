import { screen } from '@testing-library/react'
import { render } from 'tests-utils/custom-render'

import type { CardContentProps } from './CardContent'
import { CardContent } from './CardContent'

const mockResourceList = {
  data: [
    {
      id: 1,
      name: 'Resource 1',
    },
    {
      id: 2,
      name: 'Resource 2',
    },
  ],
  isLoading: false,
  isError: false,
}

jest.mock('src/hooks/useResourceList', () => ({
  useResourceList: () => ({
    applications: mockResourceList,
  }),
}))

// Mock NavigationLink to avoid `useRouter` error when rendering without a `RouterProvider`
jest.mock('src/components/NavigationLink', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}))

const mockUserPermissions = {
  isLoading: false,
  isUserAllowedTo: () => true,
}

jest.mock('src/hooks/useUserPermissions', () => ({
  useUserPermissions: () => mockUserPermissions,
}))

describe('CardContent', () => {
  const defaultProps = {
    basePath: '/test',
    parentResourceId: '1',
    resourceTypePlural: 'applications' as const,
  } satisfies CardContentProps

  beforeEach(() => {
    // Reset mocks before each test
    mockResourceList.data = [
      {
        id: 1,
        name: 'Resource 1',
      },
      {
        id: 2,
        name: 'Resource 2',
      },
    ]
    mockResourceList.isLoading = false
    mockResourceList.isError = false
    mockUserPermissions.isLoading = false
  })

  it('renders resource list correctly', () => {
    render(<CardContent {...defaultProps} />)

    expect(screen.getByLabelText('Resource 1')).toBeInTheDocument()
    expect(screen.getByLabelText('Resource 2')).toBeInTheDocument()
  })

  it('shows loading state', () => {
    mockResourceList.isLoading = true
    render(<CardContent {...defaultProps} />)

    // When loading, resources aren't fetched yet, so skeletons have undefined IDs
    const skeletons = screen.getAllByTestId('resource-item-undefined-skeleton')
    expect(skeletons).toHaveLength(3) // Default maxLength is 3
  })

  it('handles empty state', () => {
    mockResourceList.data = []
    render(<CardContent {...defaultProps} />)

    expect(screen.getByText('No Applications')).toBeInTheDocument()
  })

  it('handles error state', () => {
    mockResourceList.isError = true
    render(<CardContent {...defaultProps} />)

    expect(screen.getByText('Failed to load applications')).toBeInTheDocument()
  })
})
