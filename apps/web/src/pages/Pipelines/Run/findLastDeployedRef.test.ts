import type { SdkModels } from '@devopness/sdk-js'

import { findLastDeployedRef } from './utils'

describe('findLastDeployedRef', () => {
  const mockRepository = {
    name: 'repo',
    user_name: 'owner',
    full_name: 'owner/repo',
    html_url: 'https://github.com/owner/repo',
    branches: [
      {
        name: 'main',
        repo_full_name: 'owner/repo',
        commit: {
          hash: 'abc123',
          message: 'main commit',
          committed_at: '2021-01-01',
          provider: 'github' as SdkModels.SourceProviderName,
          repository: 'owner/repo',
          url: 'https://github.com/test/test',
          author_email: 'test@test.com',
          author_name: 'Test User',
        },
      },
      {
        name: 'develop',
        repo_full_name: 'owner/repo',
        commit: {
          hash: 'def456',
          message: 'develop commit',
          committed_at: '2021-01-01',
          provider: 'github' as SdkModels.SourceProviderName,
          repository: 'owner/repo',
          url: 'https://github.com/test/test',
          author_email: 'test@test.com',
          author_name: 'Test User',
        },
      },
      {
        name: 'staging',
        repo_full_name: 'owner/repo',
        commit: {
          hash: 'ghi789',
          message: 'staging commit',
          committed_at: '2021-01-01',
          provider: 'github' as SdkModels.SourceProviderName,
          repository: 'owner/repo',
          url: 'https://github.com/test/test',
          author_email: 'test@test.com',
          author_name: 'Test User',
        },
      },
    ],
    tags: [
      {
        name: 'v1.0.0',
        commit: {
          hash: 'xyz789',
          url: 'https://github.com/test/test',
        },
      },
    ],
  } as const satisfies SdkModels.Repository

  describe('when source_type is branch', () => {
    const mockBranchDeployment: SdkModels.ActionDeploymentContent = {
      source_type: 'branch',
      source_ref: 'develop',
    } as SdkModels.ActionDeploymentContent

    it('should return the matching branch when it exists', () => {
      const result = findLastDeployedRef({
        repository: mockRepository,
        lastDeployment: mockBranchDeployment,
      })

      expect(result).toEqual(mockRepository.branches[1])
    })

    it('should fallback to main branch by default when specified branch does not exist', () => {
      const nonExistentBranchDeployment = {
        ...mockBranchDeployment,
        source_ref: 'feature/non-existent',
      }

      const result = findLastDeployedRef({
        repository: mockRepository,
        lastDeployment: nonExistentBranchDeployment,
      })

      expect(result).toEqual(mockRepository.branches[0]) // main branch
    })

    it('should fallback to specified default branch when branch does not exist', () => {
      const nonExistentBranchDeployment = {
        ...mockBranchDeployment,
        source_ref: 'feature/non-existent',
      }

      const result = findLastDeployedRef({
        repository: mockRepository,
        lastDeployment: nonExistentBranchDeployment,
        defaultBranch: 'staging',
      })

      expect(result).toEqual(mockRepository.branches[2]) // staging branch
    })

    it('should return undefined when default branch fallback does not exist', () => {
      const repositoryWithoutMain = {
        ...mockRepository,
        branches: [
          {
            name: 'develop',
            repo_full_name: 'owner/repo',
            commit: {
              hash: 'def456',
              message: 'develop commit',
              committed_at: '2021-01-01',
              provider: 'github' as SdkModels.SourceProviderName,
              repository: 'owner/repo',
              url: 'https://github.com/test/test',
              author_email: 'test@test.com',
              author_name: 'Test User',
            },
          },
        ],
      }

      const nonExistentBranchDeployment = {
        ...mockBranchDeployment,
        source_ref: 'feature/non-existent',
      }

      const result = findLastDeployedRef({
        repository: repositoryWithoutMain,
        lastDeployment: nonExistentBranchDeployment,
      })

      expect(result).toBeUndefined()
    })
  })

  describe('when source_type is tag', () => {
    const mockTagDeployment: SdkModels.ActionDeploymentContent = {
      source_type: 'tag',
      source_ref: 'v1.0.0',
    } as SdkModels.ActionDeploymentContent

    it('should return the matching tag when it exists', () => {
      const result = findLastDeployedRef({
        repository: mockRepository,
        lastDeployment: mockTagDeployment,
      })

      expect(result).toEqual(mockRepository.tags[0])
    })

    it('should return undefined when tag does not exist', () => {
      const nonExistentTagDeployment = {
        ...mockTagDeployment,
        source_ref: 'v9.9.9',
      }

      const result = findLastDeployedRef({
        repository: mockRepository,
        lastDeployment: nonExistentTagDeployment,
      })

      expect(result).toBeUndefined()
    })
  })

  describe('when source_type is invalid', () => {
    it('should return undefined for unknown source_type', () => {
      const invalidDeployment = {
        // @ts-expect-error - 'invalid_type' is not a valid SdkModels.DeploymentType
        type: 'invalid_type',
        // @ts-expect-error - 'invalid_type' is not a valid SdkModels.SourceType
        source_type: 'invalid_type',
        source_ref: 'main',
        repository: 'owner/repo',
        provider_id: 1,
        provider_name: 'github',
        pipeline_id: 1,
      } as const satisfies SdkModels.ActionDeploymentContent

      const result = findLastDeployedRef({
        repository: mockRepository,
        // @ts-expect-error - invalidDeployment is not a valid SdkModels.ActionDeploymentContent
        lastDeployment: invalidDeployment,
      })

      expect(result).toBeUndefined()
    })
  })
})
