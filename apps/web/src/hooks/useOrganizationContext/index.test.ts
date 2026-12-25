import { renderHook } from '@testing-library/react'
import { useParams } from '@tanstack/react-router'
import { useAction } from 'src/services/hooks/action'
import {
  useOrganization,
  useOrganizations,
} from 'src/services/hooks/organizations'
import useProject from 'src/services/hooks/project'

import { useOrganizationContext } from './index'

jest.mock('@tanstack/react-router', () => ({
  useParams: jest.fn(),
}))

jest.mock('src/services/hooks/action', () => ({
  useAction: jest.fn(),
}))

jest.mock('src/services/hooks/organizations', () => ({
  useOrganization: jest.fn(),
  useOrganizations: jest.fn(),
}))

jest.mock('src/services/hooks/project', () => ({
  __esModule: true,
  default: jest.fn(),
}))

describe('useOrganizationContext', () => {
  beforeEach(() => {
    jest.mocked(useParams).mockReturnValue({} as never)
    jest.mocked(useAction).mockReturnValue({
      data: undefined,
      isLoading: false,
    } as never)
    jest.mocked(useProject).mockReturnValue({
      data: undefined,
      isLoading: false,
    } as never)
    jest.mocked(useOrganization).mockReturnValue({
      data: undefined,
      isLoading: false,
    } as never)
    jest.mocked(useOrganizations).mockReturnValue({
      data: [],
      isLoading: false,
    } as never)
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('defaults to 3 organizations per page', () => {
    renderHook(() => useOrganizationContext())

    expect(useOrganizations).toHaveBeenCalledWith({
      page: 1,
      perPage: 3,
    })
  })

  it('allows callers to override the organization page size', () => {
    renderHook(() => useOrganizationContext({ organizationsPerPage: 100 }))

    expect(useOrganizations).toHaveBeenCalledWith({
      page: 1,
      perPage: 100,
    })
  })
})
