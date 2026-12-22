import { fireEvent, render, screen } from '@testing-library/react'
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

  it('opens on tap when touch is enabled', async () => {
    const tooltipTitle = 'Required permission missing'
    render(
      <Tooltip
        title={tooltipTitle}
        enableTouch
      >
        <button>Disabled action</button>
      </Tooltip>
    )

    fireEvent.touchStart(screen.getByText('Disabled action'))

    expect(
      await screen.findByRole('tooltip', { name: tooltipTitle })
    ).toBeVisible()
  })
})
