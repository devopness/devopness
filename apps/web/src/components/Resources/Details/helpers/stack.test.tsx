import { EMPTY_CONTENT } from 'src/constants/content'

import { resourceDataToDetails } from '.'

/**
 * Tests for Stack field functionality
 * Covers all possible combinations of programming language, framework and engine version:
 * - Programming language only
 * - Programming language with engine version
 * - Programming language with framework and engine version
 */
describe('resourceDataToDetails', () => {
  describe('stack', () => {
    /**
     * Tests error handling for missing programming language data
     */
    it('should handle missing programming language data', () => {
      const mockWithoutStack = {
        id: 1,
        name: 'test-app',
      }

      const result = resourceDataToDetails.stack(mockWithoutStack as any)

      expect(result).toEqual({
        shouldDisableTextWrap: true,
        label: 'stack',
        emptyContent: EMPTY_CONTENT,
      })
    })

    /**
     * Tests display of programming language only
     * Case: When framework is 'none' and engine_version is 'none'
     */
    it('should display programming language only when no framework or engine version', () => {
      const mockProgrammingLanguageOnly = {
        programming_language: 'python',
        programming_language_human_readable: 'Python',
        framework: 'none',
        engine_version: 'none',
      }

      const result = resourceDataToDetails.stack(
        mockProgrammingLanguageOnly as any
      )

      expect(result).toEqual({
        shouldDisableTextWrap: true,
        label: 'stack',
        icon: 'python',
        value: 'Python',
        emptyContent: EMPTY_CONTENT,
      })
    })

    /**
     * Tests display of programming language with engine version
     * Case: When framework is 'none' but engine_version is specified
     */
    it('should display programming language with engine version when no framework', () => {
      const mockWithEngineVersion = {
        programming_language: 'python',
        programming_language_human_readable: 'Python',
        framework: 'none',
        engine_version: '3.9',
      }

      const result = resourceDataToDetails.stack(mockWithEngineVersion as any)

      expect(result).toEqual({
        shouldDisableTextWrap: true,
        label: 'stack',
        icon: 'python',
        value: 'Python 3.9',
        emptyContent: EMPTY_CONTENT,
      })
    })

    /**
     * Tests display of full stack information
     * Case: When all fields (programming language, framework, engine version) are specified
     */
    it('should display full stack information with framework', () => {
      const mockFullStack = {
        programming_language: 'python',
        programming_language_human_readable: 'Python',
        framework: 'django',
        framework_human_readable: 'Django',
        engine_version: '3.9',
      }

      const result = resourceDataToDetails.stack(mockFullStack as any)

      expect(result).toEqual({
        shouldDisableTextWrap: true,
        label: 'stack',
        icon: 'python-django',
        value: 'Django (Python 3.9)',
        emptyContent: EMPTY_CONTENT,
      })
    })

    /**
     * Tests handling of different programming language and framework combinations
     */
    it('should handle different programming language and framework combinations', () => {
      const testCases = [
        {
          input: {
            programming_language: 'nodejs',
            programming_language_human_readable: 'Node.js',
            framework: 'express',
            framework_human_readable: 'Express',
            engine_version: '18.x',
          },
          expected: {
            icon: 'nodejs-express',
            value: 'Express (Node.js 18.x)',
          },
        },
        {
          input: {
            programming_language: 'php',
            programming_language_human_readable: 'PHP',
            framework: 'laravel',
            framework_human_readable: 'Laravel',
            engine_version: '8.1',
          },
          expected: {
            icon: 'php-laravel',
            value: 'Laravel (PHP 8.1)',
          },
        },
      ]

      testCases.forEach(({ input, expected }) => {
        const result = resourceDataToDetails.stack(input as any)

        expect(result).toEqual({
          shouldDisableTextWrap: true,
          label: 'stack',
          icon: expected.icon,
          value: expected.value,
          emptyContent: EMPTY_CONTENT,
        })
      })
    })
  })
})
