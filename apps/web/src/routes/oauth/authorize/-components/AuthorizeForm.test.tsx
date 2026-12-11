import { render, screen, waitFor, within } from 'tests-utils/custom-render'

import { AuthorizeForm } from './AuthorizeForm'

jest.mock('src/services/clerk/auth', () => ({
  useAuth: () => ({
    token:
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJhcGkuZGV2b3BuZXNzLmNvbSIsImlhdCI6MTcxMjYyMTYwMywiZXhwIjoxNzEyNTg5MjAzLCJhdWQiOiJ3d3cubXktcHJvZHVjdC5jb20iLCJzdWIiOiJzb21lb25lQGV4YW1wbGUuY29tIiwic2NvcGUiOlsic2VydmVyOnJlYWQiXX0.GirkUv0UI1kUORKpcWSrSKsfbM-s5Hwd1LSlDpExgbg',
    getToken: async () =>
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJhcGkuZGV2b3BuZXNzLmNvbSIsImlhdCI6MTcxMjYyMTYwMywiZXhwIjoxNzEyNTg5MjAzLCJhdWQiOiJ3d3cubXktcHJvZHVjdC5jb20iLCJzdWIiOiJzb21lb25lQGV4YW1wbGUuY29tIiwic2NvcGUiOlsic2VydmVyOnJlYWQiXX0.GirkUv0UI1kUORKpcWSrSKsfbM-s5Hwd1LSlDpExgbg',
  }),
}))

const OriginalURLSearchParams = global.URLSearchParams

describe('AuthorizeForm', () => {
  let mockSearch = ''

  beforeEach(() => {
    mockSearch = ''
    global.URLSearchParams = jest.fn().mockImplementation(() => {
      return new OriginalURLSearchParams(mockSearch)
    }) as typeof URLSearchParams
  })

  afterEach(() => {
    global.URLSearchParams = OriginalURLSearchParams
  })

  it('shows the incomplete request screen when client_name is not a string', async () => {
    const next = btoa(
      JSON.stringify({
        redirect_uri: 'http://127.0.0.1:54321/callback',
        client_name: { name: 'Cursor' },
      })
    )
    mockSearch = `?next=${encodeURIComponent(next)}`

    render(<AuthorizeForm />)

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          name: /incomplete authorization request/i,
        })
      ).toBeInTheDocument()
    })

    expect(
      screen.queryByRole('heading', {
        name: /^authorize /i,
      })
    ).not.toBeInTheDocument()
  })

  it.each([
    'javascript:alert(1)',
    'data:text/html,hello',
    'vbscript:msgbox(1)',
  ])('rejects redirect_uri with blocked scheme %s', async (redirect_uri) => {
    const next = btoa(
      JSON.stringify({
        redirect_uri,
        client_name: 'Cursor',
      })
    )
    mockSearch = `?next=${encodeURIComponent(next)}`

    render(<AuthorizeForm />)

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          name: /invalid authorization request/i,
        })
      ).toBeInTheDocument()
    })
  })

  it('shows consent for a custom redirect_uri scheme', async () => {
    const next = btoa(
      JSON.stringify({
        redirect_uri: 'cursor://callback',
        client_name: 'Cursor',
      })
    )
    mockSearch = `?next=${encodeURIComponent(next)}`

    render(<AuthorizeForm />)

    expect(
      await screen.findByRole('heading', { name: 'Authorize application' })
    ).toBeInTheDocument()
  })

  it('shows Go home when the next parameter is missing', async () => {
    mockSearch = ''

    render(<AuthorizeForm />)

    expect(
      await screen.findByRole('button', { name: 'Go home' })
    ).toBeInTheDocument()
  })

  it('shows the consent screen with the app details and Cancel before Confirm', async () => {
    const next = btoa(
      JSON.stringify({
        redirect_uri: 'http://127.0.0.1:54321/callback',
        client_name: 'Cursor',
      })
    )
    mockSearch = `?next=${encodeURIComponent(next)}`

    render(<AuthorizeForm />)

    expect(
      await screen.findByRole('heading', { name: 'Authorize application' })
    ).toBeInTheDocument()

    const details = screen.getByText('Name').closest('dl') as HTMLElement
    expect(within(details).getByText('Cursor')).toBeInTheDocument()
    expect(within(details).getByText('127.0.0.1:54321')).toBeInTheDocument()
    expect(
      within(details).getByText('Full account: provisioning, deploying, CI/CD')
    ).toBeInTheDocument()

    const labels = screen
      .getAllByRole('button')
      .map((button) => button.textContent)
    expect(labels).toEqual(['Cancel', 'Confirm'])
  })
})
