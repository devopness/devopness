import '@testing-library/jest-dom'

import useSWR from 'swr'

import { useEnvironment } from './environment'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('Environment', () => {
  it('should be able to return a environment', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Environment name',
        },
      },
    })

    const environment = useEnvironment(1)

    expect(environment.error).toBeUndefined()
    expect(environment.isError).toBeFalsy()
    expect(environment.isLoading).toBeFalsy()
    expect(environment.environment?.id).toBe(1)
    expect(environment.environment?.name).toBe('Environment name')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Environment member not found',
        status: 404,
      },
      data: undefined,
    })

    const environment = useEnvironment(1)

    expect(environment.error.message).toBe('Environment member not found')
    expect(environment.error.status).toBe(404)
    expect(environment.isError).toBeTruthy()
    expect(environment.isLoading).toBeFalsy()
    expect(environment.environment).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const environment = useEnvironment(1)

    expect(environment.error).toBeUndefined()
    expect(environment.isError).toBeFalsy()
    expect(environment.isLoading).toBeTruthy()
    expect(environment.environment).toBeUndefined()
  })
})
