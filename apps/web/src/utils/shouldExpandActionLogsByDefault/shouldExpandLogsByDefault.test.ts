import { SdkModels } from '@devopness/sdk-js'

import { shouldExpandLogsByDefault } from '.'

describe('shouldExpandLogsByDefault', () => {
  it('should not expand logs for multi-target actions', () => {
    expect(
      shouldExpandLogsByDefault({
        isSingleTarget: false,
        isSingleStep: true,
        targetStatus: SdkModels.ActionStatus.Completed,
      })
    ).toBe(false)
  })

  describe('single step actions', () => {
    const baseProps = {
      isSingleTarget: true,
      isSingleStep: true,
    }

    it('should expand when completed', () => {
      expect(
        shouldExpandLogsByDefault({
          ...baseProps,
          targetStatus: SdkModels.ActionStatus.Completed,
        })
      ).toBe(true)
    })

    it('should expand when failed', () => {
      expect(
        shouldExpandLogsByDefault({
          ...baseProps,
          targetStatus: SdkModels.ActionStatus.Failed,
        })
      ).toBe(true)
    })

    it('should not expand when in progress', () => {
      expect(
        shouldExpandLogsByDefault({
          ...baseProps,
          targetStatus: SdkModels.ActionStatus.InProgress,
        })
      ).toBe(false)
    })
  })

  describe('multi step actions', () => {
    const baseProps = {
      isSingleTarget: true,
      isSingleStep: false,
    }

    it('should expand when completed', () => {
      expect(
        shouldExpandLogsByDefault({
          ...baseProps,
          targetStatus: SdkModels.ActionStatus.Completed,
        })
      ).toBe(true)
    })

    it('should expand when failed', () => {
      expect(
        shouldExpandLogsByDefault({
          ...baseProps,
          targetStatus: SdkModels.ActionStatus.Failed,
        })
      ).toBe(true)
    })

    it('should expand when in progress', () => {
      expect(
        shouldExpandLogsByDefault({
          ...baseProps,
          targetStatus: SdkModels.ActionStatus.InProgress,
        })
      ).toBe(true)
    })

    it('should not expand when pending', () => {
      expect(
        shouldExpandLogsByDefault({
          ...baseProps,
          targetStatus: SdkModels.ActionStatus.Pending,
        })
      ).toBe(false)
    })
  })
})
