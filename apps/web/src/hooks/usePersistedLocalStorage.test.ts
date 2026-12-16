import { act, renderHook } from '@testing-library/react'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

describe('usePersistedLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns the parsed value when the stored value is valid JSON', () => {
    localStorage.setItem('test:key', JSON.stringify(320))

    const { result } = renderHook(() =>
      usePersistedLocalStorage('test:key', 240)
    )

    expect(result.current[0]).toBe(320)
  })

  it('returns the initial value when the stored value is not valid JSON', () => {
    localStorage.setItem('test:key', 'oops')

    const { result } = renderHook(() =>
      usePersistedLocalStorage('test:key', 240)
    )

    expect(result.current[0]).toBe(240)
  })

  it('returns the initial value when there is no stored value', () => {
    const { result } = renderHook(() =>
      usePersistedLocalStorage('test:key', 240)
    )

    expect(result.current[0]).toBe(240)
  })

  it('persists updates to localStorage', () => {
    const { result } = renderHook(() =>
      usePersistedLocalStorage('test:key', 240)
    )

    act(() => {
      result.current[1](300)
    })

    expect(result.current[0]).toBe(300)
    expect(localStorage.getItem('test:key')).toBe('300')
  })
})
