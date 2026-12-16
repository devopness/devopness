import { act, fireEvent, render, screen } from 'tests-utils/custom-render'

import * as oauthRedirectUri from 'src/utils/oauthRedirectUri'

import { clearCompletion, saveCompletion } from './completionStorage'
import { OAuthCompletion, OAUTH_REDIRECT_DELAY_MS } from './OAuthCompletion'

const STORAGE_KEY = 'oauth:authorize:completion'

const REDIRECT_URI = 'https://mcp.devopness.com/callback?code=abc'

describe('OAuthCompletion', () => {
  let redirectSpy: jest.SpyInstance

  beforeEach(() => {
    clearCompletion()
    sessionStorage.clear()
    jest.useFakeTimers()
    redirectSpy = jest
      .spyOn(oauthRedirectUri, 'redirectToOAuthClient')
      .mockImplementation(() => undefined)
  })

  afterEach(() => {
    jest.useRealTimers()
    jest.restoreAllMocks()
    clearCompletion()
    sessionStorage.clear()
  })

  it('shows the completed state and redirects after the delay', () => {
    saveCompletion({ clientName: 'Cursor', redirectUri: REDIRECT_URI })

    render(<OAuthCompletion status="completed" />)

    expect(
      screen.getByRole('heading', { name: 'Authorization complete' })
    ).toBeInTheDocument()
    expect(
      screen.getByText('Devopness is now connected to Cursor.')
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Redirecting to mcp.devopness.com in 5s/)
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Return to Cursor' })
    ).toBeInTheDocument()

    act(() => {
      jest.advanceTimersByTime(OAUTH_REDIRECT_DELAY_MS)
    })

    expect(redirectSpy).toHaveBeenCalledWith(REDIRECT_URI)
    expect(sessionStorage.getItem(STORAGE_KEY)).toBeNull()
  })

  it('shows the canceled state and redirects with the denial response', () => {
    const deniedUri = 'cursor://callback?error=access_denied'
    saveCompletion({ clientName: 'Cursor', redirectUri: deniedUri })

    render(<OAuthCompletion status="canceled" />)

    expect(
      screen.getByRole('heading', { name: 'Authorization canceled' })
    ).toBeInTheDocument()
    expect(
      screen.getByText('No access was granted to Cursor.')
    ).toBeInTheDocument()

    act(() => {
      jest.advanceTimersByTime(OAUTH_REDIRECT_DELAY_MS)
    })

    expect(redirectSpy).toHaveBeenCalledWith(deniedUri)
  })

  it('updates the countdown while waiting', () => {
    saveCompletion({ clientName: 'Cursor', redirectUri: REDIRECT_URI })

    render(<OAuthCompletion status="completed" />)

    act(() => {
      jest.advanceTimersByTime(1000)
    })

    expect(
      screen.getByText(/Redirecting to mcp.devopness.com in 4s/)
    ).toBeInTheDocument()
  })

  it('redirects immediately when the return button is clicked', () => {
    saveCompletion({ clientName: 'Cursor', redirectUri: REDIRECT_URI })

    render(<OAuthCompletion status="completed" />)

    fireEvent.click(screen.getByRole('button', { name: 'Return to Cursor' }))

    expect(redirectSpy).toHaveBeenCalledWith(REDIRECT_URI)
    expect(redirectSpy).toHaveBeenCalledTimes(1)
  })

  it('does not redirect twice after a manual return', () => {
    saveCompletion({ clientName: 'Cursor', redirectUri: REDIRECT_URI })

    render(<OAuthCompletion status="completed" />)

    fireEvent.click(screen.getByRole('button', { name: 'Return to Cursor' }))

    act(() => {
      jest.advanceTimersByTime(OAUTH_REDIRECT_DELAY_MS)
    })

    expect(redirectSpy).toHaveBeenCalledTimes(1)
  })

  it('allows the return button to retry after the automatic redirect', () => {
    saveCompletion({ clientName: 'Cursor', redirectUri: REDIRECT_URI })

    render(<OAuthCompletion status="completed" />)

    act(() => {
      jest.advanceTimersByTime(OAUTH_REDIRECT_DELAY_MS)
    })

    fireEvent.click(screen.getByRole('button', { name: 'Return to Cursor' }))

    expect(redirectSpy).toHaveBeenCalledTimes(2)
    expect(redirectSpy).toHaveBeenNthCalledWith(2, REDIRECT_URI)
  })

  it('still redirects when session storage is unavailable', () => {
    Object.defineProperty(sessionStorage, 'setItem', {
      configurable: true,
      value: () => {
        throw new Error('storage blocked')
      },
    })

    try {
      saveCompletion({ clientName: 'Cursor', redirectUri: REDIRECT_URI })

      render(<OAuthCompletion status="completed" />)

      act(() => {
        jest.advanceTimersByTime(OAUTH_REDIRECT_DELAY_MS)
      })

      expect(redirectSpy).toHaveBeenCalledWith(REDIRECT_URI)
    } finally {
      Object.defineProperty(sessionStorage, 'setItem', {
        configurable: true,
        value: Storage.prototype.setItem,
      })
    }
  })

  it('does not redirect when there is no stored completion', () => {
    render(<OAuthCompletion status="completed" />)

    expect(screen.getByText('You can close this window.')).toBeInTheDocument()

    act(() => {
      jest.advanceTimersByTime(OAUTH_REDIRECT_DELAY_MS)
    })

    expect(redirectSpy).not.toHaveBeenCalled()
  })

  it('ignores malformed stored completions', () => {
    sessionStorage.setItem(STORAGE_KEY, '{not json')

    render(<OAuthCompletion status="completed" />)

    expect(screen.getByText('You can close this window.')).toBeInTheDocument()
    expect(sessionStorage.getItem(STORAGE_KEY)).toBeNull()
  })
})
