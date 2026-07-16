import { SdkModels } from '@devopness/sdk-js'
import { EMPTY_CONTENT } from 'src/constants/content'
import { formatDateTime } from 'src/utils/timeFormatters'
import {
  getOsInfo,
  serverResponseMock,
} from 'tests-utils/msw/servers/responseMocks'

import { OS_SUPPORT_CYCLE_ICONS, resourceDataToDetails } from '.'

/**
 * Tests for OS Support Cycle functionality
 * Covers all possible states of an Operating System's lifecycle:
 * - Supported (within standard support period)
 * - Unsupported (between standard support end and endOfLife)
 * - endOfLife (past end of life date)
 */
describe('resourceDataToDetails', () => {
  // Fixed date for consistent test results across all OS versions
  const mockNow = new Date('2025-01-20')

  beforeAll(() => {
    jest.useFakeTimers()
    jest.setSystemTime(mockNow)
  })

  afterAll(() => {
    jest.useRealTimers()
  })

  describe('os_version_code', () => {
    /**
     * Tests error handling for missing OS data
     */
    it('should handle missing os_version_code', () => {
      const mockWithoutOS = {
        ...serverResponseMock,
        os_version_code: null,
      }

      const result = resourceDataToDetails.os_version_code(mockWithoutOS)

      expect(result).toEqual({
        label: 'operating system',
        emptyContent: EMPTY_CONTENT,
      })
    })

    /**
     * Tests a fully supported OS (Ubuntu 22.04)
     * Date used: 2025-01-20
     * Support ends: 2027-04-01
     * endOfLife: 2032-04-01
     */
    it('should handle supported OS (Ubuntu 22.04)', () => {
      const mockUbuntu2204 = {
        ...serverResponseMock,
        os_version_code: SdkModels.CloudOsVersionCode.Ubuntu2204,
        os: getOsInfo(SdkModels.CloudOsVersionCode.Ubuntu2204),
      }

      const result = resourceDataToDetails.os_version_code(mockUbuntu2204)

      // Validates both visual indicator (icon name and color) for supported state
      expect(result?.statusIcon?.name).toBe(
        OS_SUPPORT_CYCLE_ICONS.supported.name
      )
      expect(result?.statusIcon?.color).toBe(
        OS_SUPPORT_CYCLE_ICONS.supported.color
      )

      // Ensures tooltip shows correct support end date information
      expect(result?.tooltip?.value).toBe(
        `This version is supported until ${formatDateTime(mockUbuntu2204.os.end_standard_support_at)}`
      )
    })

    /**
     * Tests an unsupported OS (Ubuntu 18.04)
     * Date used: 2025-01-20
     * Support ended: 2023-06-01
     * endOfLife: 2028-04-01
     */
    it('should handle unsupported OS (Ubuntu 18.04)', () => {
      const mockUbuntu1804 = {
        ...serverResponseMock,
        os_version_code: SdkModels.CloudOsVersionCode.Ubuntu1804,
        os: getOsInfo(SdkModels.CloudOsVersionCode.Ubuntu1804),
      }

      const result = resourceDataToDetails.os_version_code(mockUbuntu1804)

      // Validates warning state visual indicators
      expect(result?.statusIcon?.name).toBe(
        OS_SUPPORT_CYCLE_ICONS.unsupported.name
      )
      expect(result?.statusIcon?.color).toBe(
        OS_SUPPORT_CYCLE_ICONS.unsupported.color
      )

      // Ensures tooltip shows endOfLife date for planning purposes
      expect(result?.tooltip?.value).toBe(
        `This version is not currently supported and it will reach end of life in ${formatDateTime(mockUbuntu1804.os.end_of_life_at)}`
      )
    })

    /**
     * Tests an endOfLife OS (CentOS 7)
     * Date used: 2025-01-20
     * Support ended: 2020-08-06
     * endOfLife: 2024-06-30
     */
    it('should handle endOfLife OS (CentOS 7)', () => {
      const mockCentos7 = {
        ...serverResponseMock,
        os_version_code: SdkModels.CloudOsVersionCode.Centos7,
        os: getOsInfo(SdkModels.CloudOsVersionCode.Centos7),
      }

      const result = resourceDataToDetails.os_version_code(mockCentos7)

      // Validates error state visual indicators
      expect(result?.statusIcon?.name).toBe(
        OS_SUPPORT_CYCLE_ICONS.endOfLife.name
      )
      expect(result?.statusIcon?.color).toBe(
        OS_SUPPORT_CYCLE_ICONS.endOfLife.color
      )

      // Ensures tooltip shows when endOfLife occurred
      expect(result?.tooltip?.value).toBe(
        `This version has reached end of life in ${formatDateTime(mockCentos7.os.end_of_life_at)}`
      )
    })
  })
})
