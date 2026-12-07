import { isResourceId } from '.'

describe('isResourceId', () => {
  const validIds = [
    {
      value: '123',
      description: 'numeric ID',
    },
    {
      value: '123e4567-e89b-12d3-a456-426614174000',
      description: 'UUID v4',
    },
    {
      value: '75e4dcd0-e89b-12d3-a456-426614174000',
      description: 'UUID v4 with different first segment',
    },
  ]

  const invalidIds = [
    {
      value: '',
      description: 'empty string',
    },
    {
      value: 'not-an-id',
      description: 'string with hyphens',
    },
    {
      value: '123invalid',
      description: 'number followed by text',
    },
    {
      value: 'invalid123',
      description: 'text followed by number',
    },
    {
      value: '123e4567-e89b-X2d3-a456-426614174000',
      description: 'UUID with invalid characters',
    },
    {
      value: '123e4567-e89b-62d3-a456-426614174000',
      description: 'UUID with invalid version number',
    },
  ]

  it.each(validIds)(
    'should return true for valid $description: "$value"',
    ({ value }) => {
      expect(isResourceId(value)).toBe(true)
    }
  )

  it.each(invalidIds)(
    'should return false for invalid $description: "$value"',
    ({ value }) => {
      expect(isResourceId(value)).toBe(false)
    }
  )

  it('should return false for undefined or null', () => {
    expect(isResourceId(undefined as unknown as string)).toBe(false)
    expect(isResourceId(null as unknown as string)).toBe(false)
  })
})
