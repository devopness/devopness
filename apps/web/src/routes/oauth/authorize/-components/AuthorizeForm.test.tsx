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
    jest.restoreAllMocks()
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

  it('forwards every parameter from next to the confirm request', async () => {
    const payload = {
      response_type: 'code',
      client_id: 'client-id',
      code_challenge: 'code-challenge',
      code_challenge_method: 'S256',
      redirect_uri: 'http://127.0.0.1:54321/callback',
      state: 'state',
      resource: 'https://mcp.example.com/mcp',
      scope: '',
      client_name: 'opencode',
    }
    mockSearch = `?next=${encodeURIComponent(btoa(JSON.stringify(payload)))}`

    // A failed response keeps the test away from window.location navigation,
    // which jsdom does not implement. Only the outgoing URL matters here.
    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: false,
      status: 400,
      statusText: 'Bad Request',
      json: async () => ({ error: 'expected test error' }),
    } as Response)

    const { user } = render(<AuthorizeForm />)
    await user.click(await screen.findByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1))

    const requestedUrl = new URL(fetchSpy.mock.calls[0][0] as string)
    expect(Object.fromEntries(requestedUrl.searchParams.entries())).toEqual(
      payload
    )
  })

  it('omits a non-string state from the confirm request', async () => {
    const payload = {
      response_type: 'code',
      client_id: 'client-id',
      redirect_uri: 'http://127.0.0.1:54321/callback',
      state: { unexpected: true },
      client_name: 'opencode',
    }
    mockSearch = `?next=${encodeURIComponent(btoa(JSON.stringify(payload)))}`

    // A failed response avoids the navigation that jsdom does not implement.
    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: false,
      status: 400,
      statusText: 'Bad Request',
      json: async () => ({ error: 'expected test error' }),
    } as Response)

    const { user } = render(<AuthorizeForm />)
    await user.click(await screen.findByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1))

    const requestedUrl = new URL(fetchSpy.mock.calls[0][0] as string)
    expect(requestedUrl.searchParams.has('state')).toBe(false)
  })
})
