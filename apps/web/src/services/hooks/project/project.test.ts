import '@testing-library/jest-dom'

import useSWR from 'swr'

import { useProject } from './project'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('Project', () => {
  it('should be able to return a project', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Project name',
        },
      },
    })

    const project = useProject(1)

    expect(project.error).toBeUndefined()
    expect(project.isError).toBeFalsy()
    expect(project.isLoading).toBeFalsy()
    expect(project.project?.id).toBe(1)
    expect(project.project?.name).toBe('Project name')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Project member not found',
        status: 404,
      },
      data: undefined,
    })

    const project = useProject(1)

    expect(project.error.message).toBe('Project member not found')
    expect(project.error.status).toBe(404)
    expect(project.isError).toBeTruthy()
    expect(project.isLoading).toBeFalsy()
    expect(project.project).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const project = useProject(1)

    expect(project.error).toBeUndefined()
    expect(project.isError).toBeFalsy()
    expect(project.isLoading).toBeTruthy()
    expect(project.project).toBeUndefined()
  })
})
