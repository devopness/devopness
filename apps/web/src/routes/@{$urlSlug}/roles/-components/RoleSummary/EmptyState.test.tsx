import { render } from 'tests-utils/custom-render'

import { EmptyState } from './EmptyState'

const RESOURCE_URL = '/@acme/roles/add'

describe('RoleSummary EmptyState', () => {
  it('renders an enabled add button', () => {
    const { getByRole, queryByText } = render(<EmptyState url={RESOURCE_URL} />)

    expect(getByRole('button', { name: /add role/i })).not.toBeDisabled()
    expect(queryByText(/you don't have permission/i)).not.toBeInTheDocument()
  })

  it('renders a disabled add button with a tooltip when disabled', async () => {
    const { getByRole, findByText, user } = render(
      <EmptyState
        url={RESOURCE_URL}
        disabled
      />
    )

    const button = getByRole('button', { name: /add role/i })
    expect(button).toBeDisabled()

    await user.hover(button.parentElement as HTMLElement)
    expect(
      await findByText("You don't have permission to create roles.")
    ).toBeInTheDocument()
  })
})
