import { isNumber } from '.'

describe('isNumber', () => {
  const validNumbers = [
    {
      value: '0',
      description: 'zero',
    },
    {
      value: '1',
      description: 'single digit',
    },
    {
      value: '123',
      description: 'multiple digits',
    },
    {
      value: '9999999999',
      description: 'large number',
    },
    {
      value: '01',
      description: 'leading zero',
    },
    {
      value: '1.23',
      description: 'decimal number',
    },
    {
      value: '-123',
      description: 'negative number',
    },
    {
      value: '12.0',
      description: 'trailing decimal zero',
    },
  ]

  const invalidNumbers = [
    {
      value: '',
      description: 'empty string',
    },
    {
      value: 'abc',
      description: 'letters',
    },
    {
      value: '123abc',
      description: 'numbers with letters',
    },
  ]

  it.each(validNumbers)(
    'should return true for valid $description: "$value"',
    ({ value }) => {
      expect(isNumber(value)).toBe(true)
    }
  )

  it.each(invalidNumbers)(
    'should return false for invalid $description: "$value"',
    ({ value }) => {
      expect(isNumber(value)).toBe(false)
    }
  )

  it('should return false for undefined or null', () => {
    expect(isNumber(undefined as unknown as string)).toBe(false)
    expect(isNumber(null as unknown as string)).toBe(false)
  })
})
