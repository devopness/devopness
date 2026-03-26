import { useLocation, useNavigate } from '@tanstack/react-router'
import { renderHook } from '@testing-library/react'
import {
  getResourceId,
  ResourceFrequency,
  ResourceLastActionStatus,
  ResourceName,
} from 'src/components/ResourcesSummary/utils'
import { useCronJobs } from 'src/services/hooks/cronjobs/cronjobList'

import { useCronJobSummary } from './useCronJobSummary'

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
}))

jest.mock('src/components/NavigationLink', () => ({
  __esModule: true,
  default: () => null,
}))

jest.mock('src/hooks/usePagination', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    pagination: {},
    currentPage: 1,
    setPageCount: jest.fn(),
  })),
}))

jest.mock('src/services/hooks/cronjobs/cronjobList')
jest.mock('src/components/ResourcesSummary/utils')
jest.mock('src/utils/resourceType', () => ({
  getResourceName: jest.fn(() => 'Test Cron Job'),
}))

const useCronJobsMock = useCronJobs as jest.Mock
const useLocationMock = useLocation as jest.Mock
const useNavigateMock = useNavigate as jest.Mock

describe('useCronJobSummary', () => {
  const projectId = 1
  const environmentId = 1

  beforeEach(() => {
    useLocationMock.mockReturnValue({
      pathname: '/projects/1/environments/1/cronjobs',
    })
    useNavigateMock.mockReturnValue(jest.fn())
    useCronJobsMock.mockReturnValue({
      data: [
        {
          id: 10,
          name: 'Backup',
          command: 'tar -czf backup.tar.gz /data',
          pattern: '0 0 * * *',
          run_as_user: 'root',
        },
      ],
      isLoading: false,
      pageCount: 1,
    })
    ;(getResourceId as jest.Mock).mockReturnValue(10)
    ;(ResourceName as jest.Mock).mockReturnValue('Backup Name JSX')
    ;(ResourceFrequency as jest.Mock).mockReturnValue('Daily frequency')
    ;(ResourceLastActionStatus as jest.Mock).mockReturnValue('Success status')
  })

  it('should return mapped data correctly', () => {
    const { result } = renderHook(() =>
      useCronJobSummary({ projectId, environmentId })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 10,
      namePlain: 'Test Cron Job',
      cardHeaderLabel: 'NAME',
      pattern: 'Daily frequency',
      last_action_status: 'Success status',
    })
    expect(ResourceName).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Test Cron Job' })
    )
  })

  it('should enable expected actions', () => {
    const { result } = renderHook(() =>
      useCronJobSummary({ projectId, environmentId })
    )

    expect(result.current.actions).toMatchObject({
      deploy: true,
    })
    // Remove should NOT be present (or should be undefined/false)
    expect(result.current.actions?.remove).toBeFalsy()
  })
})
