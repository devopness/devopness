import { act, renderHook } from '@testing-library/react'
import { SnackbarProvider } from 'notistack'

import { useNotifications } from '.'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <SnackbarProvider>{children}</SnackbarProvider>
)

describe('useNotifications', () => {
  it('uses the past tense for a rotate operation', () => {
    const { result } = renderHook(() => useNotifications(), { wrapper })

    let message = ''
    act(() => {
      message = result.current.triggerNotification({
        resourceType: 'api-token',
        operation: 'rotate',
      })
    })

    expect(message).toBe('API Token rotated successfully!')
  })
})
