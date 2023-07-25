import '@testing-library/jest-dom'

import { useState } from 'react'

import type { SWRHook } from 'swr'
import useSWR from 'swr'

import { usePipeline } from './pipeline'
import devopnessApi from 'src/services/devopness/api'

jest.mock('src/services/devopness/api')
jest.mock('swr')
jest.mock('react')
jest.mock('src/hooks/notification', () => ({
  useNotifications: jest.fn(() => ({
    notifyError: jest.fn(),
  })),
}))

const useSWRMock = useSWR as jest.MockedFunction<SWRHook>
const useStateMock = useState as jest.MockedFunction<typeof useState>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Pipeline', () => {
  it('should be able to return a pipeline', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Pipeline',
        },
      },
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const pipeline = usePipeline(1)

    expect(pipeline.error).toBeUndefined()
    expect(pipeline.isError).toBeFalsy()
    expect(pipeline.isLoading).toBeFalsy()
    expect(pipeline.pipeline?.id).toBe(1)
    expect(pipeline.pipeline?.name).toBe('Pipeline')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Pipeline not found',
        status: 404,
      },
      data: undefined,
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const pipeline = usePipeline(1)

    expect(pipeline.error.message).toBe('Pipeline not found')
    expect(pipeline.error.status).toBe(404)
    expect(pipeline.isError).toBeTruthy()
    expect(pipeline.isLoading).toBeFalsy()
    expect(pipeline.pipeline).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const pipeline = usePipeline(1)

    expect(pipeline.error).toBeUndefined()
    expect(pipeline.isError).toBeFalsy()
    expect(pipeline.isLoading).toBeTruthy()
    expect(pipeline.pipeline).toBeUndefined()
  })

  it('should be able to remove a pipeline', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Pipeline',
        },
      },
    })
    devopnessApiMock.pipelines.getPipeline.mockReturnValue({
      status: 200,
      data: {
        data: {
          id: 1,
          name: 'Pipeline',
        },
      },
    })
    devopnessApiMock.pipelines.deletePipeline.mockReturnValue({
      status: 204,
      success: true,
    })
    useStateMock.mockReturnValue([
      false,
      () => null,
    ])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const pipeline = usePipeline(1)

    await pipeline.remove(1, callbackSuccess, callbackError)

    expect(devopnessApiMock.pipelines.deletePipeline).toBeCalledTimes(1)
    expect(devopnessApiMock.pipelines.deletePipeline).toBeCalledWith(1)
    expect(callbackSuccess).toBeCalledTimes(1)
    expect(callbackError).not.toBeCalled()
  })

  it('should not be able to remove a pipeline', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Pipeline',
        },
      },
    })
    devopnessApiMock.pipelines.getPipeline.mockReturnValue({
      status: 200,
      data: {
        message: {
          id: 1,
          name: 'Pipeline',
        },
      },
    })
    devopnessApiMock.pipelines.deletePipeline.mockRejectedValue({
      status: 500,
      success: false,
      message: 'Internal server error',
    })
    useStateMock.mockReturnValue([
      false,
      () => null,
    ])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const pipeline = usePipeline(1)

    await pipeline.remove(1, callbackSuccess, callbackError)

    expect(devopnessApiMock.pipelines.deletePipeline).toBeCalledTimes(1)
    expect(devopnessApiMock.pipelines.deletePipeline).toBeCalledWith(1)
    expect(callbackSuccess).not.toBeCalled()
    expect(callbackError).toBeCalledTimes(1)
  })
})
