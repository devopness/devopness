import { renderHook } from '@testing-library/react-hooks'

import { useIsOverflowing } from '.'

describe('useIsOverflowing', () => {
  // Mock window.addEventListener and removeEventListener
  const addEventListenerSpy = jest.spyOn(window, 'addEventListener')
  const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener')

  beforeEach(() => {
    // Clear mock calls between tests
    jest.clearAllMocks()
  })

  it('should return false when element is not overflowing', () => {
    // Create a mock element that is not overflowing
    const mockElement = {
      scrollWidth: 100,
      clientWidth: 100,
    }

    const ref = {
      current: mockElement as unknown as HTMLElement,
    }

    const { result } = renderHook(() => useIsOverflowing(ref))

    expect(result.current).toBe(false)
  })

  it('should return true when element is overflowing', () => {
    // Create a mock element that is overflowing
    const mockElement = {
      scrollWidth: 150,
      clientWidth: 100,
    }

    const ref = {
      current: mockElement as unknown as HTMLElement,
    }

    const { result } = renderHook(() => useIsOverflowing(ref))

    expect(result.current).toBe(true)
  })

  it('should return false when ref is null', () => {
    const ref = {
      current: null,
    }

    const { result } = renderHook(() => useIsOverflowing(ref))

    expect(result.current).toBe(false)
  })

  it('should add and remove resize event listener', () => {
    const ref = {
      current: null,
    }

    const { unmount } = renderHook(() => useIsOverflowing(ref))

    // Check if event listener was added
    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'resize',
      expect.any(Function)
    )

    // Unmount the hook
    unmount()

    // Check if event listener was removed
    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'resize',
      expect.any(Function)
    )
  })
})
