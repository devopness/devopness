import { parseParams } from './params'

const asParamRecord = <Key extends string>(key: Key, value: string) =>
  ({ [key]: value }) as Record<Key, string>

describe('parseParams', () => {
  describe('Number Validator (coerced positive integers)', () => {
    // Test with any numeric parameter - they all use the same validator
    const numericParams = [
      'projectId',
      'environmentId',
      'roleId',
      'teamId',
      'teamMemberId',
      'memberId',
    ] as const

    numericParams.forEach((param) => {
      describe(`${param}`, () => {
        it('should parse valid positive integer string', () => {
          const result = parseParams(asParamRecord(param, '123'))
          expect(result[param]).toBe(123)
          expect(typeof result[param]).toBe('number')
        })

        it('should coerce strings with spaces (trimmed by Zod)', () => {
          const result = parseParams(asParamRecord(param, ' 456 '))
          expect(result[param]).toBe(456)
        })

        it('should reject zero (not positive)', () => {
          expect(() => parseParams(asParamRecord(param, '0'))).toThrow()
        })

        it('should reject negative numbers', () => {
          expect(() => parseParams(asParamRecord(param, '-123'))).toThrow()
        })

        it('should reject float strings (not integers)', () => {
          expect(() => parseParams(asParamRecord(param, '123.45'))).toThrow()
        })

        it('should reject non-numeric strings', () => {
          expect(() => parseParams(asParamRecord(param, 'abc'))).toThrow()
        })

        it('should reject empty string', () => {
          expect(() => parseParams(asParamRecord(param, ''))).toThrow()
        })

        it('should reject null/undefined', () => {
          expect(() =>
            parseParams(asParamRecord(param, null as unknown as string))
          ).toThrow()
          expect(() =>
            parseParams(asParamRecord(param, undefined as unknown as string))
          ).toThrow()
        })
      })
    })

    it('should handle very large positive numbers', () => {
      const result = parseParams({ projectId: '999999999' })
      expect(result.projectId).toBe(999999999)
    })
  })

  describe('UUID Validator', () => {
    const validUuid = '123e4567-e89b-12d3-a456-426614174000'
    const validUuid2 = 'a1b2c3d4-e5f6-47a8-b9c0-d1e2f3a4b5c6'

    const uuidParams = [
      'tokenId',
      'personalAccessTokenId',
      'invitationId',
    ] as const

    uuidParams.forEach((param) => {
      describe(`${param}`, () => {
        it('should parse valid UUID string', () => {
          const result = parseParams(asParamRecord(param, validUuid))
          expect(result[param]).toBe(validUuid)
          expect(typeof result[param]).toBe('string')
        })

        it('should parse different valid UUID formats', () => {
          const result = parseParams(asParamRecord(param, validUuid2))
          expect(result[param]).toBe(validUuid2)
        })

        it('should reject invalid UUID format (too short)', () => {
          expect(() =>
            parseParams(asParamRecord(param, '123e4567-e89b-12d3-a456'))
          ).toThrow()
        })

        it('should reject invalid UUID format (wrong structure)', () => {
          expect(() =>
            parseParams(
              asParamRecord(param, '123e4567e89b12d3a456426614174000')
            )
          ).toThrow()
        })

        it('should reject numeric string as UUID', () => {
          expect(() => parseParams(asParamRecord(param, '123456'))).toThrow()
        })

        it('should reject empty string as UUID', () => {
          expect(() => parseParams(asParamRecord(param, ''))).toThrow()
        })

        it('should reject random string as UUID', () => {
          expect(() =>
            parseParams(asParamRecord(param, 'not-a-valid-uuid'))
          ).toThrow()
        })
      })
    })
  })

  describe('URL Slug Validator', () => {
    const param = 'urlSlug'

    it('should parse valid slug with alphanumeric and hyphens', () => {
      const result = parseParams(asParamRecord(param, 'my-project-123'))
      expect(result[param]).toBe('my-project-123')
    })

    it('should parse slug with only letters', () => {
      const result = parseParams(asParamRecord(param, 'myproject'))
      expect(result[param]).toBe('myproject')
    })

    it('should parse slug with only numbers', () => {
      const result = parseParams(asParamRecord(param, '12345'))
      expect(result[param]).toBe('12345')
    })

    it('should parse slug with multiple hyphens', () => {
      const result = parseParams(asParamRecord(param, 'my-awesome-project'))
      expect(result[param]).toBe('my-awesome-project')
    })

    it('should parse slug with uppercase letters', () => {
      const result = parseParams(asParamRecord(param, 'MyProject123'))
      expect(result[param]).toBe('MyProject123')
    })

    it('should allow slug starting with hyphen (current regex)', () => {
      const result = parseParams(asParamRecord(param, '-myproject'))
      expect(result[param]).toBe('-myproject')
    })

    it('should allow slug ending with hyphen (current regex)', () => {
      const result = parseParams(asParamRecord(param, 'myproject-'))
      expect(result[param]).toBe('myproject-')
    })

    it('should reject empty string', () => {
      expect(() => parseParams(asParamRecord(param, ''))).toThrow()
    })

    it('should reject slug with spaces', () => {
      expect(() => parseParams(asParamRecord(param, 'my project'))).toThrow()
    })

    it('should reject slug with underscores', () => {
      expect(() => parseParams(asParamRecord(param, 'my_project'))).toThrow()
    })

    it('should reject slug with dots', () => {
      expect(() => parseParams(asParamRecord(param, 'my.project'))).toThrow()
    })

    it('should reject slug with special characters', () => {
      expect(() => parseParams(asParamRecord(param, 'my@project'))).toThrow()
      expect(() => parseParams(asParamRecord(param, 'my/project'))).toThrow()
      expect(() => parseParams(asParamRecord(param, 'my\\project'))).toThrow()
    })
  })

  describe('Multiple Parameters', () => {
    it('should parse multiple numeric parameters together', () => {
      const result = parseParams({
        projectId: '123',
        environmentId: '456',
        roleId: '789',
      })

      expect(result.projectId).toBe(123)
      expect(result.environmentId).toBe(456)
      expect(result.roleId).toBe(789)
    })

    it('should parse mixed parameter types together', () => {
      const validUuid = '123e4567-e89b-12d3-a456-426614174000'
      const result = parseParams({
        projectId: '123',
        tokenId: validUuid,
        urlSlug: 'my-project',
      })

      expect(result.projectId).toBe(123)
      expect(result.tokenId).toBe(validUuid)
      expect(result.urlSlug).toBe('my-project')
    })

    it('should parse all parameter types together', () => {
      const validUuid = '123e4567-e89b-12d3-a456-426614174000'

      const result = parseParams({
        projectId: '1',
        environmentId: '2',
        roleId: '3',
        teamId: '4',
        teamMemberId: '5',
        memberId: '6',
        tokenId: validUuid,
        personalAccessTokenId: validUuid,
        invitationId: validUuid,
        urlSlug: 'test-slug',
      })

      // Verify all numeric types
      expect(typeof result.projectId).toBe('number')
      expect(typeof result.environmentId).toBe('number')
      expect(typeof result.roleId).toBe('number')
      expect(typeof result.teamId).toBe('number')
      expect(typeof result.teamMemberId).toBe('number')
      expect(typeof result.memberId).toBe('number')

      // Verify all UUID types
      expect(typeof result.tokenId).toBe('string')
      expect(result.tokenId).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
      )
      expect(typeof result.personalAccessTokenId).toBe('string')
      expect(typeof result.invitationId).toBe('string')

      // Verify URL slug type
      expect(typeof result.urlSlug).toBe('string')
      expect(result.urlSlug).toMatch(/^[a-zA-Z0-9-]+$/)
    })

    it('should throw if any parameter is invalid in multi-param scenario', () => {
      expect(() =>
        parseParams({
          projectId: '123',
          environmentId: 'invalid',
        })
      ).toThrow()
    })

    it('should throw if one UUID is invalid among valid params', () => {
      expect(() =>
        parseParams({
          projectId: '123',
          tokenId: 'not-a-uuid',
        })
      ).toThrow()
    })
  })

  describe('Real-World Route Examples', () => {
    it('should parse project route params', () => {
      const result = parseParams({ projectId: '42' })
      expect(result.projectId).toBe(42)
    })

    it('should parse role edit route params', () => {
      const result = parseParams({
        projectId: '10',
        roleId: '20',
      })
      expect(result.projectId).toBe(10)
      expect(result.roleId).toBe(20)
    })

    it('should parse environment route params', () => {
      const result = parseParams({
        projectId: '100',
        environmentId: '200',
      })
      expect(result.projectId).toBe(100)
      expect(result.environmentId).toBe(200)
    })

    it('should parse team member route params', () => {
      const result = parseParams({
        projectId: '5',
        teamId: '15',
        teamMemberId: '25',
      })
      expect(result.projectId).toBe(5)
      expect(result.teamId).toBe(15)
      expect(result.teamMemberId).toBe(25)
    })

    it('should parse API token route params', () => {
      const validUuid = 'a1b2c3d4-e5f6-47a8-b9c0-d1e2f3a4b5c6'
      const result = parseParams({
        projectId: '99',
        tokenId: validUuid,
      })
      expect(result.projectId).toBe(99)
      expect(result.tokenId).toBe(validUuid)
    })

    it('should parse personal access token route params', () => {
      const validUuid = '123e4567-e89b-12d3-a456-426614174000'
      const result = parseParams({
        personalAccessTokenId: validUuid,
      })
      expect(result.personalAccessTokenId).toBe(validUuid)
    })

    it('should parse team invitation route params', () => {
      const validUuid = '123e4567-e89b-12d3-a456-426614174000'
      const result = parseParams({
        projectId: '10',
        teamId: '20',
        invitationId: validUuid,
      })
      expect(result.projectId).toBe(10)
      expect(result.teamId).toBe(20)
      expect(result.invitationId).toBe(validUuid)
    })
  })

  describe('Error Handling', () => {
    it('should throw notFound error for invalid numeric parameters', () => {
      expect(() => parseParams({ projectId: 'invalid' })).toThrow()
    })

    it('should throw notFound error for invalid UUID parameters', () => {
      expect(() => parseParams({ tokenId: 'not-a-uuid' })).toThrow()
    })

    it('should throw notFound error for invalid URL slug parameters', () => {
      expect(() => parseParams({ urlSlug: 'invalid slug!' })).toThrow()
    })

    it('should throw notFound error for empty values', () => {
      expect(() => parseParams({ projectId: '' })).toThrow()
      expect(() => parseParams({ tokenId: '' })).toThrow()
      expect(() => parseParams({ urlSlug: '' })).toThrow()
    })
  })
})
