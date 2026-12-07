import { useLocation, useNavigate } from '@tanstack/react-router'
import { act, renderHook, waitFor } from '@testing-library/react'
import usePagination from 'src/hooks/usePagination'

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
}))

const useLocationMock = useLocation as jest.Mock
const useNavigateMock = useNavigate as jest.Mock

describe('usePagination', () => {
  const mockNavigate = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    window.history.pushState(
      {},
      '',
      '/projects/1/environments/2/applications/996#variables'
    )
    useLocationMock.mockReturnValue({
      hash: '#variables',
      pathname: '/projects/1/environments/2/applications/996',
    })
    useNavigateMock.mockReturnValue(mockNavigate)
  })

  it('keeps the current tab hash when navigating to the next page', async () => {
    const { result } = renderHook(() => usePagination())

    await waitFor(() => {
      expect(result.current.currentPage).toBe(1)
    })

    act(() => {
      result.current.pagination.nextPaginateAction()
    })

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/projects/1/environments/2/applications/996',
      search: { page: 2 },
      hash: 'variables',
    })
  })
})
