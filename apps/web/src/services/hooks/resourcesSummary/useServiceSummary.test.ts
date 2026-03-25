import { useLocation, useNavigate } from '@tanstack/react-router'
import { renderHook } from '@testing-library/react'
import {
  ResourceLastActionStatus,
  ResourceName,
} from 'src/components/ResourcesSummary/utils'
import { useServices } from 'src/services/hooks/services/serviceList'

import { useResourceActions } from './useResourceActions'
import { useServiceSummary } from './useServiceSummary'

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
  Link: ({ children, to }: any) => `<Link to="${to}">${children}</Link>`,
}))

jest.mock('src/services/hooks/services/serviceList')
jest.mock('./useResourceActions')
jest.mock('src/components/ResourcesSummary/utils', () => ({
  getResourceId: (fields: any) => fields.id,
  ResourceName: jest.fn(({ name }) => `ResourceName(${name})`),
  ResourceLastActionStatus: jest.fn(
    (fields) => `ResourceLastActionStatus(${fields.id})`
  ),
}))
jest.mock('src/utils/resourceType', () => ({
  getResourceName: (fields: any) => fields.name,
}))

describe('useServiceSummary', () => {
  const mockNavigate = jest.fn()
  const mockLocation = { pathname: '/projects/3/environments/3/services' }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useNavigate as jest.Mock).mockReturnValue(mockNavigate)
    ;(useLocation as jest.Mock).mockReturnValue(mockLocation)
    ;(useResourceActions as jest.Mock).mockReturnValue({
      actions: [
        { label: 'Deploy', name: 'deploy' },
        { label: 'Get Status', name: 'get-status' },
      ],
    })
  })

  it('maps data correctly', () => {
    const mockServices = [
      { id: 20, name: 'Docker', version: '20.10' },
    ]
    ;(useServices as jest.Mock).mockReturnValue({
      data: mockServices,
      isLoading: false,
      pageCount: 1,
    })

    const { result } = renderHook(() =>
      useServiceSummary({ projectId: 3, environmentId: 3 })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 20,
      namePlain: 'Docker',
      version: '20.10',
      cardHeaderLabel: 'NAME',
    })
    expect(ResourceName).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Docker' })
    )
    expect(ResourceLastActionStatus).toHaveBeenCalledWith(mockServices[0])
  })

  it('navigates correctly on deploy action', () => {
    const mockServices = [
      { id: 20, name: 'Docker' },
    ]
    ;(useServices as jest.Mock).mockReturnValue({
      data: mockServices,
      isLoading: false,
      pageCount: 1,
    })

    const { result } = renderHook(() =>
      useServiceSummary({ projectId: 3, environmentId: 3 })
    )

    result.current.navigateCallback('deploy', { id: 20 } as any)

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/projects/3/environments/3/services/20/deploy',
      state: {
        service: JSON.stringify(mockServices[0]),
      },
    })
  })

  it('navigates correctly on get-status action', () => {
    const mockServices = [
      { id: 20, name: 'Docker' },
    ]
    ;(useServices as jest.Mock).mockReturnValue({
      data: mockServices,
      isLoading: false,
      pageCount: 1,
    })

    const { result } = renderHook(() =>
      useServiceSummary({ projectId: 3, environmentId: 3 })
    )

    result.current.navigateCallback('get-status', { id: 20 } as any)

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/projects/3/environments/3/services/20/get-status',
      state: {
        service: JSON.stringify(mockServices[0]),
      },
    })
  })
})
