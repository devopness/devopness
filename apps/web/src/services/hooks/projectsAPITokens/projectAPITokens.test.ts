import '@testing-library/jest-dom'

import type { SdkExceptions } from '@devopness/sdk-js'
import { renderHook } from '@testing-library/react'
import useSWR from 'swr'
import { ContextProvidersWrapper } from 'tests-utils/custom-render'

import devopnessApi from '../../devopness/api'
import { useProjectAPITokens } from './projectAPITokens'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

const projectId = 1
const mockTokens = [
  {
    id: 'token-1',
    name: 'Token 1',
  },
  {
    id: 'token-2',
    name: 'Token 2',
  },
]

describe('useProjectAPITokens', () => {
  it('should be able to return a list of project API tokens', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: mockTokens,
        pageCount: 1,
      },
    })

    const { result } = renderHook(
      () =>
        useProjectAPITokens({
          projectId,
        }),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toEqual(mockTokens)
    expect(result.current.pageCount).toBe(1)
  })

  it('should be able to return an error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Project not found',
        status: 404,
      } as SdkExceptions.ErrorResponseData,
      data: undefined,
    })

    const { result } = renderHook(
      () =>
        useProjectAPITokens({
          projectId,
        }),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(result.current.error).toEqual({
      message: 'Project not found',
      status: 404,
    })
    expect(result.current.isError).toBeTruthy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toEqual([])
    expect(result.current.pageCount).toBe(0)
  })

  it('should be able to return isLoading as true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result } = renderHook(
      () =>
        useProjectAPITokens({
          projectId,
        }),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toEqual([])
    expect(result.current.pageCount).toBe(0)
  })

  it('should not make an API call without a projectId', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    devopnessApiMock.apiTokens.listProjectApiTokens.mockReturnValue()

    const { result } = renderHook(
      () =>
        useProjectAPITokens({
          projectId: undefined,
        }),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(
      devopnessApiMock.apiTokens.listProjectApiTokens
    ).not.toHaveBeenCalled()
    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toEqual([])
    expect(result.current.pageCount).toBe(0)
  })

  it('should handle pagination parameters correctly', () => {
    const page = 2
    const perPage = 15

    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: mockTokens,
        pageCount: 3,
      },
    })

    renderHook(
      () =>
        useProjectAPITokens({
          projectId,
          page,
          perPage,
        }),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(useSWRMock).toHaveBeenCalledWith(
      [
        projectId,
        page,
        perPage,
        `projects/${projectId}/tokens?page=${page}&perPage=${perPage}`,
      ],
      expect.any(Function),
      expect.any(Object)
    )
  })
})
