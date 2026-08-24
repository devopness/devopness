import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { render } from 'tests-utils/custom-render'

import { EmptyTokenState } from './EmptyTokenState'

// `EmptyTokenState` is only ever rendered for the api-tokens page, which is
// intentionally cast to `ResourceTypePlural` at the call site — see
// ApiTokensSummary.tsx.
const API_TOKENS_RESOURCE_TYPE = 'api-tokens' as ResourceTypePlural

describe('EmptyTokenState', () => {
  it('renders an enabled add button when the user can add tokens', () => {
    const { getByRole, queryByText } = render(
      <EmptyTokenState
        url="/projects/1/api-tokens/add"
        resourceType={API_TOKENS_RESOURCE_TYPE}
      />
    )

    const button = getByRole('button', { name: /add api token/i })
    expect(button).not.toBeDisabled()
    expect(queryByText(/only the organization owner/i)).not.toBeInTheDocument()
  })

  it('renders a disabled add button with a tooltip when the user cannot add tokens', async () => {
    const { getByRole, findByText, user } = render(
      <EmptyTokenState
        url="/projects/1/api-tokens/add"
        resourceType={API_TOKENS_RESOURCE_TYPE}
        disabled
        disabledTooltip="Only the organization owner can manage Project API Tokens."
      />
    )

    const button = getByRole('button', { name: /add api token/i })
    expect(button).toBeDisabled()

    // The button itself has `pointer-events: none` while disabled (so a
    // native disabled element doesn't swallow the hover) — the Tooltip
    // listens on its wrapping element instead, same as a real mouse hover
    // would resolve to.
    await user.hover(button.parentElement as HTMLElement)
    expect(
      await findByText(
        'Only the organization owner can manage Project API Tokens.'
      )
    ).toBeInTheDocument()
  })
})
