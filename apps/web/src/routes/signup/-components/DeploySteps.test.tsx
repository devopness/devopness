import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { DeploySteps } from './DeploySteps'

describe('DeploySteps', () => {
  const originalObserver = window.ResizeObserver

  beforeEach(() => {
    window.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  })

  afterEach(() => {
    window.ResizeObserver = originalObserver
  })

  it('renders the desk as a decorative image so an inline SVG cannot break the layout', () => {
    const { container } = render(<DeploySteps />)
    const desk = container.querySelector('img[src="sign-up-desk.svg"]')

    expect(desk).toHaveAttribute('alt', '')
  })

  it('shows the updated deployment steps and explains the supported Git providers', async () => {
    const user = userEvent.setup()
    render(<DeploySteps />)

    expect(
      screen.getAllByRole('button').map((step) => step.textContent)
    ).toEqual(['Sign up', 'Git repo', 'App setup', 'Cloud', 'Server', 'Deploy'])
    const repository = screen.getByRole('button', {
      name: 'Step 2 of 6: Connect your Git repository',
    })
    await user.hover(repository)
    expect(screen.getByRole('tooltip')).toHaveTextContent(
      "Choose the repository with your app's code from GitHub, GitLab or Bitbucket."
    )
  })

  it('keeps the focused explanation open after the pointer leaves until Escape', async () => {
    const user = userEvent.setup()
    render(<DeploySteps />)
    const step = screen.getByRole('button', { name: /step 1 of 6/i })

    await user.tab()
    await user.hover(step)
    await user.unhover(step)

    expect(step).toHaveFocus()
    expect(step).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('tooltip')).toHaveTextContent('Create your account')

    await user.keyboard('{Escape}')
    expect(step).toHaveFocus()
    expect(step).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('keeps the original flight mounted when a pointer replays the Deploy step', async () => {
    const user = userEvent.setup()
    const { container } = render(<DeploySteps />)
    const deploy = screen.getByRole('button', {
      name: /step 6 of 6: Deploy your app/i,
    })
    const originalFlight = container.querySelector('.flight')

    await user.hover(deploy)
    expect(deploy).toHaveAttribute('aria-expanded', 'true')
    expect(container.querySelector('.flight')).toBe(originalFlight)
    await user.unhover(deploy)
    expect(deploy).toHaveAttribute('aria-expanded', 'false')
    expect(container.querySelector('.flight')).toBe(originalFlight)
  })

  it('measures the heading again for each flight and after a resize', () => {
    const { container } = render(
      <main>
        <DeploySteps />
        <h1 className="cl-headerTitle">Create your account</h1>
      </main>
    )
    const flight = container.querySelector<SVGSVGElement>('.flight')!
    const heading = screen.getByRole('heading')
    const bounds = jest.spyOn(heading, 'getBoundingClientRect')
    bounds.mockReturnValue(new DOMRect(400, 150, 300, 30))
    fireEvent.animationStart(flight)
    expect(flight.style.getPropertyValue('--flight-x')).toBe('372px')

    bounds.mockReturnValue(new DOMRect(500, 200, 300, 30))
    fireEvent.animationIteration(flight)
    expect(flight.style.getPropertyValue('--flight-x')).toBe('472px')
    expect(flight.style.getPropertyValue('--flight-y')).toBe('200px')

    bounds.mockReturnValue(new DOMRect(300, 100, 300, 30))
    fireEvent(window, new Event('resize'))
    expect(flight.style.getPropertyValue('--flight-x')).toBe('272px')
    expect(flight.style.getPropertyValue('--flight-y')).toBe('100px')
  })
})
