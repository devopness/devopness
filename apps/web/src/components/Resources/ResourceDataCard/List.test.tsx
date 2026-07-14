import { useMediaQuery } from '@mui/material'
import { waitFor } from '@testing-library/react'
import { render } from 'tests-utils/custom-render'

import { ResourceDataCardList } from './List'

jest.mock('@mui/material', () => ({
  ...jest.requireActual('@mui/material'),
  useMediaQuery: jest.fn(),
}))

describe('ResourceDataCardList', () => {
  const defaultProps = {
    cards: [
      {
        title: 'App 1',
        items: [
          { label: 'Stack', value: 'Node.js' },
          { label: 'Status', value: 'Active' },
        ],
      },
      {
        title: 'App 2',
        items: [
          { label: 'Stack', value: 'Python' },
          { label: 'Status', value: 'Inactive' },
        ],
      },
    ],
    isLoading: false,
    pageCount: 1,
    pagination: {
      onPageChange: jest.fn(),
      currentPage: 1,
      perPageSelection: {
        perPage: 10,
        setPerPage: jest.fn(),
      },
    } as any,
  }

  beforeEach(() => {
    ;(useMediaQuery as jest.Mock).mockReturnValue(true) // Simulating mobile
  })

  it('renders a list of cards based on data', () => {
    const { getByText, getAllByText } = render(
      <ResourceDataCardList {...defaultProps} />
    )

    expect(getByText('App 1')).toBeInTheDocument()
    expect(getByText('App 2')).toBeInTheDocument()

    // Each row in schema (except title/first column) becomes an item in the card
    // "App 1" is the title from row 1, "App 2" from row 2
    // "Stack" and "Status" are labels in the card items for both cards
    expect(getAllByText('Stack')).toHaveLength(2)
    expect(getAllByText('Status')).toHaveLength(2)
  })

  it('renders loading state when isLoading is true', async () => {
    const { getAllByTestId } = render(
      <ResourceDataCardList
        {...defaultProps}
        isLoading={true}
      />
    )

    // ResourceDataCardLoading renders skeletons
    await waitFor(() => {
      expect(getAllByTestId('skeleton').length).toBeGreaterThan(0)
    })
  })

  it('renders empty state when no cards are provided', () => {
    const { getByText } = render(
      <ResourceDataCardList
        {...defaultProps}
        cards={[]}
        emptyTableMessage="No results found"
      />
    )

    expect(getByText('No results found')).toBeInTheDocument()
  })

  it('calls onAdd when the add tile is clicked and not disabled', async () => {
    const onAdd = jest.fn()
    const { getByRole, user } = render(
      <ResourceDataCardList
        {...defaultProps}
        onAdd={onAdd}
        resourceTypeHumanReadable="Resource"
      />
    )

    await user.click(getByRole('button', { name: /add resource/i }))
    expect(onAdd).toHaveBeenCalledTimes(1)
  })

  it('does not call onAdd when the add tile is disabled, and shows the tooltip', async () => {
    const onAdd = jest.fn()
    const { getByRole, findByText, user } = render(
      <ResourceDataCardList
        {...defaultProps}
        onAdd={onAdd}
        disabledAdd
        disabledAddTooltip="Only the organization owner can manage this resource."
        resourceTypeHumanReadable="Resource"
      />
    )

    const addTile = getByRole('button', { name: /add resource/i })
    await user.click(addTile)
    expect(onAdd).not.toHaveBeenCalled()

    await user.hover(addTile)
    expect(
      await findByText('Only the organization owner can manage this resource.')
    ).toBeInTheDocument()
  })
})
