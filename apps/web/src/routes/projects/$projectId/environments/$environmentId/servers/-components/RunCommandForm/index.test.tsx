import '@testing-library/jest-dom'

import { fireEvent, screen, waitFor } from '@testing-library/react'
import { render } from 'tests-utils/custom-render'

import { useRunCommandServer } from 'src/services/hooks/server'

import { RunCommandForm } from '.'

jest.mock('src/services/hooks/server', () => ({
  useRunCommandServer: jest.fn(),
}))

const useRunCommandServerMock = useRunCommandServer as jest.MockedFunction<
  typeof useRunCommandServer
>

describe('RunCommandForm', () => {
  const run = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    useRunCommandServerMock.mockReturnValue({
      run,
      isMutating: false,
    } as unknown as ReturnType<typeof useRunCommandServer>)
  })

  it('preserves command whitespace exactly as typed', async () => {
    const command = '  echo "trailing\\ "   '

    render(
      <RunCommandForm
        projectId={9990}
        environmentId={10676}
        serverId={3746}
      />
    )

    fireEvent.change(screen.getByPlaceholderText('df -h'), {
      target: { value: command },
    })
    fireEvent.click(screen.getByRole('button', { name: /run command/i }))

    await waitFor(() => {
      expect(run).toHaveBeenCalledTimes(1)
    })
    expect(run).toHaveBeenCalledWith(
      3746,
      expect.objectContaining({ command, run_as_user: 'devopness' }),
      undefined,
      expect.any(Function)
    )
  })

  it('rejects a whitespace-only command', async () => {
    render(
      <RunCommandForm
        projectId={9990}
        environmentId={10676}
        serverId={3746}
      />
    )

    fireEvent.change(screen.getByPlaceholderText('df -h'), {
      target: { value: '   \t  ' },
    })
    fireEvent.click(screen.getByRole('button', { name: /run command/i }))

    await waitFor(() => {
      expect(screen.getByText('Enter a command to run')).toBeInTheDocument()
    })
    expect(run).not.toHaveBeenCalled()
  })
})
