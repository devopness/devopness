import '@testing-library/jest-dom'

import useSWR from 'swr'

import { useApplication } from './application'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('Application', () => {
  it('should be able to return a application', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Application name',
        },
      },
    })

    const application = useApplication(1)

    expect(application.error).toBeUndefined()
    expect(application.isError).toBeFalsy()
    expect(application.isLoading).toBeFalsy()
    expect(application.application?.id).toBe(1)
    expect(application.application?.name).toBe('Application name')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Application member not found',
        status: 404,
      },
      data: undefined,
    })

    const application = useApplication(1)

    expect(application.error.message).toBe('Application member not found')
    expect(application.error.status).toBe(404)
    expect(application.isError).toBeTruthy()
    expect(application.isLoading).toBeFalsy()
    expect(application.application).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const application = useApplication(1)

    expect(application.error).toBeUndefined()
    expect(application.isError).toBeFalsy()
    expect(application.isLoading).toBeTruthy()
    expect(application.application).toBeUndefined()
  })
})
