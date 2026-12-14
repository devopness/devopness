import { render, screen, within } from 'tests-utils/custom-render'

import { BannerNotFoundContent } from './index'

describe('BannerNotFoundContent', () => {
  it('shows accessible not-found copy without operation status chips', () => {
    window.history.replaceState(
      {},
      '',
      '/projects/12/environments/3/servers/99'
    )

    render(<BannerNotFoundContent />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Page not found' })
    ).toHaveFocus()
    expect(
      screen.getByText(
        "We couldn't find this page, or you may not have access to it. Check the address, or ask a project owner for access."
      )
    ).toBeInTheDocument()
    expect(screen.queryByText(/failed/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/action/i)).not.toBeInTheDocument()

    const pageDetails = screen.getByText('Page').closest('dl') as HTMLElement
    expect(
      within(pageDetails).getByText('/projects/12/environments/3/servers/99')
    ).toBeInTheDocument()

    expect(screen.getByText('Go home')).toHaveAttribute('target', '_self')
    expect(screen.getByRole('button', { name: 'Go back' })).toBeInTheDocument()
  })
})
