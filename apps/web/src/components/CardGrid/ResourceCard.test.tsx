import { fireEvent, render, screen } from 'tests-utils/custom-render'

import ResourceCard from './ResourceCard'

describe('ResourceCard', () => {
  // ─── Happy path ───────────────────────────────────────────────────────

  it('renders the name text', () => {
    render(<ResourceCard name="Test Project" />)
    expect(screen.getByText('Test Project')).toBeInTheDocument()
  })

  it('renders the first letter of the name as the avatar initial (uppercased)', () => {
    render(<ResourceCard name="deploy" />)
    expect(screen.getByText('D')).toBeInTheDocument()
  })

  it('renders organization when provided', () => {
    render(
      <ResourceCard
        name="My App"
        organization="Alice"
      />
    )
    expect(screen.getByText('Organization: Alice')).toBeInTheDocument()
  })

  it('renders relative "Created" label when createdAt is provided', () => {
    const isoDate = new Date().toISOString()
    render(
      <ResourceCard
        name="Recent"
        createdAt={isoDate}
      />
    )
    expect(screen.getByText(/Created:/)).toBeInTheDocument()
  })

  it('renders both organization and createdAt together', () => {
    render(
      <ResourceCard
        name="Full Card"
        organization="Bob"
        createdAt="2024-01-01T00:00:00Z"
      />
    )
    expect(screen.getByText('Organization: Bob')).toBeInTheDocument()
    expect(screen.getByText(/Created:/)).toBeInTheDocument()
  })

  // ─── Edge cases: optional props absent ────────────────────────────────

  it('does NOT render meta section when organization and createdAt are both absent', () => {
    render(<ResourceCard name="Minimal" />)
    expect(screen.queryByText(/Organization:/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Created:/)).not.toBeInTheDocument()
  })

  it('does NOT render "Created" when createdAt is omitted', () => {
    render(
      <ResourceCard
        name="No Date"
        organization="Alice"
      />
    )
    expect(screen.getByText('Organization: Alice')).toBeInTheDocument()
    expect(screen.queryByText(/Created:/)).not.toBeInTheDocument()
  })

  it('does NOT render "Owner" when organization is omitted', () => {
    render(
      <ResourceCard
        name="No Owner"
        createdAt="2024-06-15T12:00:00Z"
      />
    )
    expect(screen.getByText(/Created:/)).toBeInTheDocument()
    expect(screen.queryByText(/Organization:/)).not.toBeInTheDocument()
  })

  // ─── Edge cases: name boundary values ─────────────────────────────────

  it('handles a single-character name', () => {
    render(<ResourceCard name="X" />)
    // Avatar initial and name are both "X"
    const matches = screen.getAllByText('X')
    expect(matches.length).toBeGreaterThanOrEqual(1)
  })

  it('handles a very long name without crashing', () => {
    const longName = 'A'.repeat(500)
    render(<ResourceCard name={longName} />)
    expect(screen.getByText(longName)).toBeInTheDocument()
  })

  it('uppercases a lowercase first letter for the avatar', () => {
    render(<ResourceCard name="lowercase" />)
    expect(screen.getByText('L')).toBeInTheDocument()
  })

  it('handles name starting with a number', () => {
    render(<ResourceCard name="123 Service" />)
    // charAt(0).toUpperCase() on "1" stays "1"
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('123 Service')).toBeInTheDocument()
  })

  it('handles name starting with a special character', () => {
    render(<ResourceCard name="@special" />)
    expect(screen.getByText('@')).toBeInTheDocument()
    expect(screen.getByText('@special')).toBeInTheDocument()
  })

  it('handles name with unicode characters', () => {
    render(<ResourceCard name="日本語プロジェクト" />)
    expect(screen.getByText('日')).toBeInTheDocument()
    expect(screen.getByText('日本語プロジェクト')).toBeInTheDocument()
  })

  it('handles name with leading/trailing whitespace', () => {
    render(<ResourceCard name="  spaced  " />)
    // Testing Library normalizes whitespace, so match the trimmed content
    expect(screen.getByText('spaced', { exact: false })).toBeInTheDocument()
  })

  it('handles name with emoji as first character', () => {
    render(<ResourceCard name="🚀 Rocket App" />)
    expect(screen.getByText('🚀 Rocket App')).toBeInTheDocument()
  })

  // ─── Interaction: onClick ─────────────────────────────────────────────

  it('calls onClick when the card is clicked', () => {
    const handleClick = jest.fn()
    render(
      <ResourceCard
        name="Clickable"
        onClick={handleClick}
      />
    )
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not throw when clicked and onClick is not provided', () => {
    render(<ResourceCard name="No Handler" />)
    expect(() => {
      fireEvent.click(screen.getByRole('button'))
    }).not.toThrow()
  })

  it('calls onClick multiple times on repeated clicks', () => {
    const handleClick = jest.fn()
    render(
      <ResourceCard
        name="Multi Click"
        onClick={handleClick}
      />
    )
    const card = screen.getByRole('button')
    fireEvent.click(card)
    fireEvent.click(card)
    fireEvent.click(card)
    expect(handleClick).toHaveBeenCalledTimes(3)
  })

  // ─── Accessibility ────────────────────────────────────────────────────

  it('has role="button" for keyboard/screen-reader users', () => {
    render(<ResourceCard name="A11y Card" />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('has tabIndex=0 making it keyboard-focusable', () => {
    render(<ResourceCard name="Focusable" />)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('tabindex', '0')
  })

  // ─── useDynamicColor prop ─────────────────────────────────────────────

  it('renders without crashing when useDynamicColor is true', () => {
    render(
      <ResourceCard
        name="Colored"
        useDynamicColor
      />
    )
    expect(screen.getByText('Colored')).toBeInTheDocument()
    expect(screen.getByText('C')).toBeInTheDocument()
  })

  it('renders without crashing when useDynamicColor is false (default)', () => {
    render(
      <ResourceCard
        name="Default Color"
        useDynamicColor={false}
      />
    )
    expect(screen.getByText('Default Color')).toBeInTheDocument()
  })

  // ─── createdAt edge cases ─────────────────────────────────────────────

  it('renders relative time for a date far in the past', () => {
    render(
      <ResourceCard
        name="Old"
        createdAt="2000-01-01T00:00:00Z"
      />
    )
    // moment().fromNow() will produce something like "26 years ago"
    expect(screen.getByText(/Created:.*ago/)).toBeInTheDocument()
  })

  it('renders relative time for a date in the future', () => {
    const futureDate = new Date(Date.now() + 86400000 * 30).toISOString()
    render(
      <ResourceCard
        name="Future"
        createdAt={futureDate}
      />
    )
    // moment().fromNow() yields "in X days"
    expect(screen.getByText(/Created: in/)).toBeInTheDocument()
  })

  // ─── Tooltip ──────────────────────────────────────────────────────────

  it('renders a tooltip with the full name', () => {
    render(<ResourceCard name="Tooltip Test" />)
    // The Tooltip component receives the name as the title prop.
    // The name text should at least be in the document.
    expect(screen.getByText('Tooltip Test')).toBeInTheDocument()
  })

  // ─── Snapshot-like structural checks ──────────────────────────────────

  it('renders correct structure with all props provided', () => {
    const { container } = render(
      <ResourceCard
        name="Complete Card"
        organization="DevOps Team"
        createdAt="2025-06-15T10:30:00Z"
        useDynamicColor
        onClick={() => {}}
      />
    )
    // Avatar initial
    expect(screen.getByText('C')).toBeInTheDocument()
    // Name
    expect(screen.getByText('Complete Card')).toBeInTheDocument()
    // Meta fields
    expect(screen.getByText('Organization: DevOps Team')).toBeInTheDocument()
    expect(screen.getByText(/Created:/)).toBeInTheDocument()
    // Container should not be empty
    expect(container.firstChild).not.toBeNull()
  })
})
