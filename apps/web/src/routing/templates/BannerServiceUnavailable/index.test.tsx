import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { isApiUnavailable } from 'src/services/devopness/apiAvailability'

import { BannerServiceUnavailable } from './index'

/**
 * Overlay tests prove the global outage UX, not per-route empty states.
 * Private pages all render inside this wrapper, so these cases cover
 * /organizations, /projects, /profile/billing, and the rest.
 */
describe('BannerServiceUnavailable', () => {
  beforeEach(() => {
    jest
      .spyOn(global, 'fetch')
      .mockRejectedValue(new TypeError('Failed to fetch'))
    /**
     * Prefer reduced motion so the overlay does not start the cursor-blink
     * interval, which would setState outside act() after assertions finish.
     */
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }))
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  async function showOverlay(
    detail: Record<string, unknown> = {
      kind: 'unreachable',
      code: 'ERR_CONNECTION_REFUSED',
    }
  ) {
    render(
      <BannerServiceUnavailable>
        <div>page content</div>
      </BannerServiceUnavailable>
    )

    act(() => {
      document.dispatchEvent(
        new CustomEvent('@devopness-503-API-Error', {
          detail: { timestamp: new Date(), ...detail },
        })
      )
    })
  }

  it('replaces route content with the unreachable overlay when the API cannot be reached', async () => {
    await showOverlay()

    await waitFor(() => {
      expect(screen.getByText('Service unavailable')).toBeInTheDocument()
    })
    expect(screen.getByText('STATUS UNREACHABLE')).toBeInTheDocument()
    expect(screen.queryByText('Maintenance Mode')).not.toBeInTheDocument()
    expect(screen.queryByText('page content')).not.toBeInTheDocument()
    expect(isApiUnavailable()).toBe(true)
  })

  /**
   * Only a real HTTP 503 should keep the maintenance label.
   */
  it('shows maintenance copy for HTTP 503', async () => {
    await showOverlay({ kind: 'maintenance', httpStatus: 503 })

    await waitFor(() => {
      expect(screen.getByText('Maintenance Mode')).toBeInTheDocument()
    })
    expect(screen.getByText('STATUS #503')).toBeInTheDocument()
  })

  /**
   * Navigating used to clear overlay state, which is why /organizations and
   * other private routes became visible again during an outage.
   */
  it('keeps the overlay visible after the wrapper re-renders for a new route', async () => {
    const { rerender } = render(
      <BannerServiceUnavailable>
        <div>organizations page</div>
      </BannerServiceUnavailable>
    )

    act(() => {
      document.dispatchEvent(
        new CustomEvent('@devopness-503-API-Error', {
          detail: {
            timestamp: new Date(),
            kind: 'unreachable',
            code: 'ERR_CONNECTION_REFUSED',
          },
        })
      )
    })

    await waitFor(() => {
      expect(screen.getByText('Service unavailable')).toBeInTheDocument()
    })

    rerender(
      <BannerServiceUnavailable>
        <div>billing page</div>
      </BannerServiceUnavailable>
    )

    expect(screen.getByText('Service unavailable')).toBeInTheDocument()
    expect(screen.queryByText('billing page')).not.toBeInTheDocument()
    expect(screen.queryByText('organizations page')).not.toBeInTheDocument()
  })

  /**
   * Retry must not treat connection refused as restored, and must not say
   * the platform is in maintenance.
   */
  it('stays unreachable when Retry cannot reach the API', async () => {
    await showOverlay()

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
    })

    await userEvent.click(screen.getByRole('button', { name: 'Retry' }))

    await waitFor(() => {
      expect(
        screen.getByText('Still unreachable. Retry again in a few minutes.')
      ).toBeInTheDocument()
    })
    expect(screen.getByText('Service unavailable')).toBeInTheDocument()

    /**
     * Retry resets the button after 3s. Flush that timer inside act so
     * fail-on-console does not treat the idle-state update as a leak.
     */
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 3000))
    })
  })
})
