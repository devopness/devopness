import { renderHook } from '@testing-library/react'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

describe('usePersistedLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns the stored value when it is valid JSON', () => {
    localStorage.setItem('sidebar:width', JSON.stringify(320))

    const { result } = renderHook(() =>
      usePersistedLocalStorage('sidebar:width', 240)
    )

    expect(result.current[0]).toBe(320)
  })

  it('returns the initial value when the stored value is not valid JSON', () => {
    localStorage.setItem('sidebar:width', 'oops')

    const { result } = renderHook(() =>
      usePersistedLocalStorage('sidebar:width', 240)
    )

    expect(result.current[0]).toBe(240)
    expect(localStorage.getItem('sidebar:width')).toBe('240')
  })

  it.each([
    ['a string', JSON.stringify('oops')],
    ['null', 'null'],
    ['an object', JSON.stringify({ width: 320 })],
  ])(
    'returns the initial value when the stored value is %s instead of a number',
    (_, storedValue) => {
      localStorage.setItem('sidebar:width', storedValue)

      const { result } = renderHook(() =>
        usePersistedLocalStorage('sidebar:width', 240)
      )

      expect(result.current[0]).toBe(240)
      expect(localStorage.getItem('sidebar:width')).toBe('240')
    }
  )

  it('returns the initial value when a stored flag is not a string', () => {
    localStorage.setItem('@project_on_boarding', 'true')

    const { result } = renderHook(() =>
      usePersistedLocalStorage('@project_on_boarding', 'false')
    )

    expect(result.current[0]).toBe('false')
  })

  it('returns the initial value when nothing is stored', () => {
    const { result } = renderHook(() =>
      usePersistedLocalStorage('sidebar:width', 240)
    )

    expect(result.current[0]).toBe(240)
  })
})
