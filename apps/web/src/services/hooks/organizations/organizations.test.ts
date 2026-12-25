import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useOrganizations } from './organizations'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useOrganizations', () => {
  beforeEach(() => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('defaults to 3 organizations per page', () => {
    renderHook(() => useOrganizations({ page: 1 }))

    expect(useSWRMock).toHaveBeenCalledWith(
      [1, 3, '/organizations?page=1&perPage=3'],
      expect.any(Function),
      {}
    )
  })

  it('allows consumers to override the page size', () => {
    renderHook(() => useOrganizations({ page: 1, perPage: 100 }))

    expect(useSWRMock).toHaveBeenCalledWith(
      [1, 100, '/organizations?page=1&perPage=100'],
      expect.any(Function),
      {}
    )
  })
})
