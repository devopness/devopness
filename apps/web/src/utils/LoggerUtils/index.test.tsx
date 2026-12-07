import '@testing-library/jest-dom'

import { useNotifications } from 'src/hooks/notification'
import { fireEvent, render, screen, waitFor } from 'tests-utils/custom-render'

import LoggerUtils from '.'

jest.mock('@melloware/react-logviewer', () => ({
  LazyLog: ({ text }: { text: string }) => (
    <div>
      <div className="react-lazylog-searchbar" />
      {text}
    </div>
  ),
}))
jest.mock('src/hooks/notification')

const logText = [
  '[12:04:01] INFO  Build started',
  '[12:04:02] INFO  Cloning repository',
  '[12:04:03] INFO  bun install',
  '[12:04:20] INFO  Build finished',
].join('\n')

describe('LoggerUtils', () => {
  const writeTextMock = jest.fn()
  const notifySuccessMock = jest.fn()
  const notifyErrorMock = jest.fn()

  // userEvent.setup() inside customRender installs its own clipboard stub,
  // so the mock has to be set after render.
  const mockClipboard = () =>
    Object.defineProperty(window.navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    })

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useNotifications as jest.Mock).mockReturnValue({
      notifySuccess: notifySuccessMock,
      notifyError: notifyErrorMock,
    })
    writeTextMock.mockResolvedValue(undefined)
  })

  it('copies the full log text', async () => {
    render(<LoggerUtils text={logText} />)
    mockClipboard()

    fireEvent.click(screen.getByRole('button', { name: 'Copy this log' }))

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith(logText)
    })
    expect(notifySuccessMock).toHaveBeenCalledWith('Log copied to clipboard')
  })

  it('copies only filtered lines when the log viewer filter is active', async () => {
    render(<LoggerUtils text={logText} />)
    mockClipboard()

    const searchBar = document.querySelector<HTMLElement>(
      '.react-lazylog-searchbar'
    )!
    const input = document.createElement('input')
    input.className = 'react-lazylog-searchbar-input'
    input.value = 'bun'
    const filter = document.createElement('button')
    filter.className = 'react-lazylog-searchbar-filter active'
    searchBar.append(input, filter)

    fireEvent.click(screen.getByRole('button', { name: 'Copy this log' }))

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith('[12:04:03] INFO  bun install')
    })
  })

  it('shows an error notification when copying fails', async () => {
    writeTextMock.mockRejectedValueOnce(new Error('denied'))
    render(<LoggerUtils text={logText} />)
    mockClipboard()

    fireEvent.click(screen.getByRole('button', { name: 'Copy this log' }))

    await waitFor(() => {
      expect(notifyErrorMock).toHaveBeenCalledWith(
        'Failed to copy log to clipboard'
      )
    })
  })
})
