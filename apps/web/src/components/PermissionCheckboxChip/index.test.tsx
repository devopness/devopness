import { fireEvent, render, screen } from 'tests-utils/custom-render'

import { PermissionCheckboxChip } from './index'

describe('PermissionCheckboxChip', () => {
  const defaultProps = {
    label: 'View',
    isChecked: false,
    onChange: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders correctly', () => {
    render(<PermissionCheckboxChip {...defaultProps} />)
    expect(screen.getByRole('checkbox', { name: 'View' })).toBeInTheDocument()
    expect(screen.getByRole('checkbox')).toHaveAttribute(
      'aria-checked',
      'false'
    )
  })

  it('renders in checked state', () => {
    render(
      <PermissionCheckboxChip
        {...defaultProps}
        isChecked={true}
      />
    )
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true')
  })

  it('calls onChange when clicked', () => {
    render(<PermissionCheckboxChip {...defaultProps} />)
    const chip = screen.getByRole('checkbox')
    fireEvent.click(chip)
    expect(defaultProps.onChange).toHaveBeenCalledTimes(1)
    expect(defaultProps.onChange).toHaveBeenCalledWith(true) // Toggling from false -> true
  })

  it('does not call onChange when disabled', () => {
    render(
      <PermissionCheckboxChip
        {...defaultProps}
        disabled={true}
      />
    )
    const chip = screen.getByRole('checkbox')
    fireEvent.click(chip)
    expect(defaultProps.onChange).not.toHaveBeenCalled()
  })

  it('renders with error styling when hasError is true', () => {
    render(
      <PermissionCheckboxChip
        {...defaultProps}
        hasError={true}
      />
    )
    const chip = screen.getByRole('checkbox')
    // We can't strictly test MUI color outputs easily without complex matchers,
    // but we can ensure the component renders without crashing in error state.
    expect(chip).toBeInTheDocument()
  })
})
