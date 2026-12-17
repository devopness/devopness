import { render, screen } from 'tests-utils/custom-render'

import { BannerServerErrorContent } from './index'

describe('BannerServerErrorContent', () => {
  it('announces an error alert with reload and support actions', () => {
    render(
      <BannerServerErrorContent timestamp={new Date('2024-01-15T12:00:00Z')} />
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Something went wrong' })
    ).toHaveFocus()
    expect(
      screen.getByRole('button', { name: 'Reload page' })
    ).toBeInTheDocument()
    expect(screen.getByText('Contact support')).toHaveAttribute(
      'target',
      '_self'
    )
  })
})
