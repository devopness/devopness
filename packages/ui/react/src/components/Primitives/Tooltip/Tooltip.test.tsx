import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Tooltip } from '.'
import { testHoverTooltip } from 'src/test-utils'

describe('Tooltip', () => {
  it('renders properly', async () => {
    const tooltipTitle = 'tooltip title'
    const triggerTitle = 'tooltip trigger'

    render(
      <Tooltip title={tooltipTitle}>
        <p>{triggerTitle}</p>
      </Tooltip>
    )

    const tooltipTrigger = screen.getByText(triggerTitle)
    await testHoverTooltip({
      element: tooltipTrigger,
      tooltipText: tooltipTitle,
    })
  })

  it('opens on tap of a disabled control and closes after four seconds when touch is enabled', async () => {
    const tooltipTitle = 'Required permission missing'
    render(
      <Tooltip
        title={tooltipTitle}
        enableTouch
      >
        <button disabled>Disabled action</button>
      </Tooltip>
    )

    const trigger = screen.getByRole('button', { name: 'Disabled action' })
    fireEvent.touchStart(trigger)

    expect(
      await screen.findByRole('tooltip', { name: tooltipTitle })
    ).toBeVisible()

    fireEvent.touchEnd(trigger)

    await waitFor(
      () =>
        expect(
          screen.queryByRole('tooltip', { name: tooltipTitle })
        ).not.toBeInTheDocument(),
      { timeout: 6000 }
    )
  })
})
