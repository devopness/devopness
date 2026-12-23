import { render, screen, waitFor } from 'tests-utils/custom-render'

import { HelpSupportPopover } from './index'

let anchorEl: HTMLDivElement | undefined

const makeAnchorEl = () => {
  anchorEl = document.createElement('div')
  Object.defineProperty(anchorEl, 'getBoundingClientRect', {
    value: () => ({
      bottom: 200,
      height: 40,
      left: 100,
      right: 140,
      top: 160,
      width: 40,
      x: 100,
      y: 160,
      toJSON: () => ({}),
    }),
  })
  document.body.appendChild(anchorEl)

  return anchorEl
}

describe('HelpSupportPopover', () => {
  afterEach(() => {
    anchorEl?.remove()
    jest.clearAllMocks()
  })

  it('renders the sections, keeps the links opening in a new tab, and focuses the panel on open', async () => {
    const anchorEl = makeAnchorEl()

    render(
      <HelpSupportPopover
        anchorEl={anchorEl}
        helpLink="https://example.com/help"
        open
        onClose={jest.fn()}
      />
    )

    expect(
      screen.getByRole('heading', { name: 'Help & Support' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Resources' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Support & community' })
    ).toBeInTheDocument()

    const documentationLink = screen.getByRole('link', {
      name: /Documentation/,
    })
    const changelogLink = screen.getByRole('link', { name: /Changelog/ })
    const discussionsLink = screen.getByRole('link', {
      name: /GitHub Discussions/,
    })
    const discordLink = screen.getByRole('link', { name: /Discord Community/ })

    expect(documentationLink).toHaveAttribute(
      'href',
      'https://example.com/help'
    )
    expect(changelogLink).toHaveAttribute(
      'href',
      'https://devopness.com/changelog'
    )
    expect(discussionsLink).toHaveAttribute(
      'href',
      'https://github.com/devopness/devopness/discussions'
    )
    expect(discordLink).toHaveAttribute(
      'href',
      'https://discord.gg/5KphsWxHeJ'
    )

    for (const link of [
      documentationLink,
      changelogLink,
      discussionsLink,
      discordLink,
    ]) {
      expect(link).toHaveAttribute('target', '_blank')
    }

    await waitFor(() =>
      expect(document.activeElement).toHaveAttribute('tabindex', '-1')
    )
  })

  it('calls onClose when the close button is clicked', async () => {
    const onClose = jest.fn()
    const anchorEl = makeAnchorEl()

    render(
      <HelpSupportPopover
        anchorEl={anchorEl}
        helpLink="https://example.com/help"
        open
        onClose={onClose}
      />
    )

    await screen.findByLabelText('Close help panel')
    screen.getByLabelText('Close help panel').click()

    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
