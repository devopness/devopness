import { fireEvent } from '@testing-library/react'
import { render } from 'tests-utils/custom-render'

import { ResourceDataCard, type ResourceDataCardProps } from './index'

describe('ResourceDataCard', () => {
  const defaultProps: ResourceDataCardProps = {
    title: 'Test Title',
    headerLabel: 'Test Label',
    prefixNode: <div>Prefix</div>,
    items: [
      { label: 'Field 1', value: 'Value 1' },
      { label: 'Field 2', value: 'Value 2', icon: 'nodejs' },
    ],
    actions: <button>Click me</button>,
  }

  it('renders collapsed state correctly', () => {
    const { getByText, getByRole } = render(
      <ResourceDataCard {...defaultProps} />
    )

    expect(getByText('Test Title')).toBeInTheDocument()
    expect(getByText('Test Label')).toBeInTheDocument()
    expect(getByText('Prefix')).toBeInTheDocument()

    // Items should be rendered but card header should say it is not expanded
    expect(getByRole('button', { name: /Test Title/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    )
  })

  it('expands when clicking the header', () => {
    const { getByRole } = render(<ResourceDataCard {...defaultProps} />)

    const header = getByRole('button', { name: /Test Title/i })

    // Click to expand
    fireEvent.click(header)
    expect(header).toHaveAttribute('aria-expanded', 'true')

    // Click to collapse
    fireEvent.click(header)
    expect(header).toHaveAttribute('aria-expanded', 'false')
  })

  it('starts expanded if defaultExpanded is true', () => {
    const { getByRole } = render(
      <ResourceDataCard
        {...defaultProps}
        defaultExpanded={true}
      />
    )

    expect(getByRole('button', { name: /Test Title/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
  })
})
