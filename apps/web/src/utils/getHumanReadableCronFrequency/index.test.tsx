import getHumanReadableCronFrequency from '.'

describe('getHumanReadableCronFrequency', () => {
  describe('Valid cron expressions', () => {
    it('Should return human-readable format for every minute', () => {
      const result = getHumanReadableCronFrequency('* * * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('Every minute')
      expect(result.error).toBe('')
    })

    it('Should return human-readable format for every 5 minutes', () => {
      const result = getHumanReadableCronFrequency('*/5 * * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('Every 5 minutes')
      expect(result.error).toBe('')
    })

    it('Should return human-readable format for at 9 minutes past the hour (not every 9 minutes)', () => {
      const result = getHumanReadableCronFrequency('9 * * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('At 9 minutes past the hour')
      expect(result.error).toBe('')
    })

    it('Should return human-readable format for daily at midnight', () => {
      const result = getHumanReadableCronFrequency('0 0 * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('At 00:00')
      expect(result.error).toBe('')
    })

    it('Should return human-readable format for daily at specific time', () => {
      const result = getHumanReadableCronFrequency('30 14 * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('At 14:30')
      expect(result.error).toBe('')
    })

    it('Should return human-readable format for weekly on Sunday', () => {
      const result = getHumanReadableCronFrequency('0 0 * * 0')
      expect(result.ok).toBe(true)
      expect(result.value).toContain('Sunday')
      expect(result.error).toBe('')
    })

    it('Should return human-readable format for monthly on first day', () => {
      const result = getHumanReadableCronFrequency('0 0 1 * *')
      expect(result.ok).toBe(true)
      expect(result.value).toContain('1')
      expect(result.error).toBe('')
    })

    it('Should return human-readable format for every hour', () => {
      const result = getHumanReadableCronFrequency('0 * * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('Every hour')
      expect(result.error).toBe('')
    })

    it('Should return human-readable format for every 2 hours', () => {
      const result = getHumanReadableCronFrequency('0 */2 * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toContain('every 2 hours')
      expect(result.error).toBe('')
    })
  })

  describe('Invalid cron expressions', () => {
    it('Should return error for empty string', () => {
      const result = getHumanReadableCronFrequency('')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Cron expression is required')
    })

    it('Should return error for invalid field count', () => {
      const result = getHumanReadableCronFrequency('* *')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Invalid cron expression')
    })

    it('Should return error for invalid minute value', () => {
      const result = getHumanReadableCronFrequency('60 * * * *')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Invalid cron expression')
    })

    it('Should return error for invalid hour value', () => {
      const result = getHumanReadableCronFrequency('0 24 * * *')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Invalid cron expression')
    })

    it('Should return error for invalid day of month', () => {
      const result = getHumanReadableCronFrequency('0 0 32 * *')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Invalid cron expression')
    })

    it('Should return error for invalid month', () => {
      const result = getHumanReadableCronFrequency('0 0 1 13 *')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Invalid cron expression')
    })

    it('Should return error for invalid day of week', () => {
      const result = getHumanReadableCronFrequency('0 0 * * 8')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Invalid cron expression')
    })

    it('Should return error for non-string input', () => {
      const result = getHumanReadableCronFrequency(null as any)
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Cron expression is required')
    })

    it('Should return error for invalid characters', () => {
      const result = getHumanReadableCronFrequency('@ @ @ @ @')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).toContain('Invalid cron expression')
    })
  })

  describe('Edge cases', () => {
    it('Should handle cron expression with step values', () => {
      const result = getHumanReadableCronFrequency('*/15 * * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('Every 15 minutes')
      expect(result.error).toBe('')
    })

    it('Should handle cron expression with range', () => {
      const result = getHumanReadableCronFrequency('0 9-17 * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toContain('09:00')
      expect(result.value).toContain('17:00')
      expect(result.error).toBe('')
    })

    it('Should handle cron expression with list', () => {
      const result = getHumanReadableCronFrequency('0 9,12,15 * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toContain('09:00')
      expect(result.error).toBe('')
    })
  })

  describe('Verbose mode disabled', () => {
    it('Should return concise description, not verbose', () => {
      const result = getHumanReadableCronFrequency('* * * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('Every minute')
      expect(result.value).not.toContain('every hour')
      expect(result.value).not.toContain('every day')
    })

    it('Should return concise format for hourly tasks', () => {
      const result = getHumanReadableCronFrequency('0 * * * *')
      expect(result.ok).toBe(true)
      expect(result.value).toBe('Every hour')
      expect(result.value).not.toContain('every day')
    })
  })

  describe('Return type structure', () => {
    it('Should always return an object with ok, value, and error properties', () => {
      const validResult = getHumanReadableCronFrequency('* * * * *')
      expect(validResult).toHaveProperty('ok')
      expect(validResult).toHaveProperty('value')
      expect(validResult).toHaveProperty('error')

      const invalidResult = getHumanReadableCronFrequency('invalid')
      expect(invalidResult).toHaveProperty('ok')
      expect(invalidResult).toHaveProperty('value')
      expect(invalidResult).toHaveProperty('error')
    })

    it('Should have empty value when ok is false', () => {
      const result = getHumanReadableCronFrequency('invalid')
      expect(result.ok).toBe(false)
      expect(result.value).toBe('')
      expect(result.error).not.toBe('')
    })

    it('Should have empty error when ok is true', () => {
      const result = getHumanReadableCronFrequency('* * * * *')
      expect(result.ok).toBe(true)
      expect(result.value).not.toBe('')
      expect(result.error).toBe('')
    })
  })
})
