import type { SdkModels } from '@devopness/sdk-js'

import {
  buildPermissionKey,
  isValidPermissionKey,
  parsePermissionKey,
  PERMISSION_KEY_SEPARATOR,
  validateRequiredPermissions,
} from './permissions'

describe('permission keys', () => {
  describe('PERMISSION_KEY_SEPARATOR', () => {
    it('should be colon character', () => {
      expect(PERMISSION_KEY_SEPARATOR).toBe(':')
    })
  })

  describe('buildPermissionKey', () => {
    it('should build permission key from resource type and operation', () => {
      expect(buildPermissionKey('application', 'read')).toBe('application:read')
      expect(buildPermissionKey('server', 'update')).toBe('server:update')
      expect(buildPermissionKey('network', 'delete')).toBe('network:delete')
    })

    it('should handle resource types and operations with special characters', () => {
      expect(buildPermissionKey('ssh-key', 'create')).toBe('ssh-key:create')
      expect(buildPermissionKey('api_token', 'rotate')).toBe('api_token:rotate')
    })

    it('should handle empty strings', () => {
      expect(buildPermissionKey('', '')).toBe(':')
      expect(buildPermissionKey('application', '')).toBe('application:')
      expect(buildPermissionKey('', 'read')).toBe(':read')
    })
  })

  describe('parsePermissionKey', () => {
    it('should parse valid permission keys', () => {
      expect(parsePermissionKey('application:read')).toEqual({
        resourceType: 'application',
        operation: 'read',
      })

      expect(parsePermissionKey('server:update')).toEqual({
        resourceType: 'server',
        operation: 'update',
      })

      expect(parsePermissionKey('network:delete')).toEqual({
        resourceType: 'network',
        operation: 'delete',
      })
    })

    it('should parse permission keys with special characters', () => {
      expect(parsePermissionKey('ssh-key:create')).toEqual({
        resourceType: 'ssh-key',
        operation: 'create',
      })

      expect(parsePermissionKey('api_token:rotate')).toEqual({
        resourceType: 'api_token',
        operation: 'rotate',
      })
    })

    it('should throw error for invalid formats', () => {
      expect(() => parsePermissionKey('invalid')).toThrow(
        'Invalid permission key format: "invalid". Expected format: "resource_type:operation"'
      )

      expect(() => parsePermissionKey('too:many:parts')).toThrow(
        'Invalid permission key format'
      )

      expect(() => parsePermissionKey('')).toThrow(
        'Invalid permission key format'
      )
    })

    it('should throw error for empty resource type or operation', () => {
      expect(() => parsePermissionKey(':operation')).toThrow(
        'Both resource type and operation must be non-empty'
      )

      expect(() => parsePermissionKey('resource:')).toThrow(
        'Both resource type and operation must be non-empty'
      )

      expect(() => parsePermissionKey(':')).toThrow(
        'Both resource type and operation must be non-empty'
      )
    })
  })

  describe('isValidPermissionKey', () => {
    it('should return true for valid permission keys', () => {
      expect(isValidPermissionKey('application:read')).toBe(true)
      expect(isValidPermissionKey('server:update')).toBe(true)
      expect(isValidPermissionKey('ssh-key:create')).toBe(true)
      expect(isValidPermissionKey('api_token:rotate')).toBe(true)
    })

    it('should return false for invalid permission keys', () => {
      expect(isValidPermissionKey('invalid')).toBe(false)
      expect(isValidPermissionKey('too:many:parts')).toBe(false)
      expect(isValidPermissionKey('')).toBe(false)
      expect(isValidPermissionKey(':operation')).toBe(false)
      expect(isValidPermissionKey('resource:')).toBe(false)
      expect(isValidPermissionKey(':')).toBe(false)
    })
  })

  describe('roundtrip conversion', () => {
    it('should maintain data integrity through build and parse', () => {
      const resourceType = 'application'
      const operation = 'read'

      const key = buildPermissionKey(resourceType, operation)
      const parsed = parsePermissionKey(key)

      expect(parsed.resourceType).toBe(resourceType)
      expect(parsed.operation).toBe(operation)
    })

    it('should work with multiple examples', () => {
      const examples = [
        { resourceType: 'application', operation: 'read' },
        { resourceType: 'server', operation: 'update' },
        { resourceType: 'network', operation: 'delete' },
        { resourceType: 'ssh-key', operation: 'create' },
        { resourceType: 'api_token', operation: 'rotate' },
      ]

      examples.forEach(({ resourceType, operation }) => {
        const key = buildPermissionKey(resourceType, operation)
        const parsed = parsePermissionKey(key)

        expect(parsed.resourceType).toBe(resourceType)
        expect(parsed.operation).toBe(operation)
      })
    })
  })
})

describe('validateRequiredPermissions', () => {
  let mockStaticPermissions: SdkModels.PermissionRelation[]

  beforeEach(() => {
    mockStaticPermissions = [
      {
        resource_type: 'application',
        human_readable: 'Application',
        permissions: [
          {
            name: 'read',
            human_readable: 'Read',
            hint: 'View applications',
          },
          {
            name: 'update',
            human_readable: 'Update',
            hint: 'Update applications',
            required_permissions: [
              'application:read',
            ],
          },
          {
            name: 'delete',
            human_readable: 'Delete',
            hint: 'Delete applications',
            required_permissions: [
              'application:read',
              'application:update',
            ],
          },
        ],
      },
      {
        resource_type: 'server',
        human_readable: 'Server',
        permissions: [
          {
            name: 'read',
            human_readable: 'Read',
            hint: 'View servers',
          },
          {
            name: 'create',
            human_readable: 'Create',
            hint: 'Create servers',
          },
        ],
      },
    ]
  })

  describe('with valid permissions', () => {
    it('should return valid when all required permissions are included', () => {
      const selectedPermissions = {
        application: {
          operations: [
            { name: 'read', human_readable: 'Read' },
            { name: 'update', human_readable: 'Update' },
            { name: 'delete', human_readable: 'Delete' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.errorsByResourceType).toEqual({})
    })

    it('should return valid for permissions without required_permissions', () => {
      const selectedPermissions = {
        server: {
          operations: [
            { name: 'read', human_readable: 'Read' },
            { name: 'create', human_readable: 'Create' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.errorsByResourceType).toEqual({})
    })
  })

  describe('with missing required permissions', () => {
    it('should return invalid when required permission is missing', () => {
      const selectedPermissions = {
        application: {
          operations: [
            { name: 'delete', human_readable: 'Delete' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(1)
      expect(result.errors[0]).toBe(
        "Permission 'Delete' requires: Read, Update"
      )
      expect(result.errorsByResourceType).toHaveProperty('application')
      expect(result.errorsByResourceType.application).toEqual([
        "Permission 'Delete' requires: Read, Update",
      ])
    })

    it('should return invalid when one of multiple required permissions is missing', () => {
      const selectedPermissions = {
        application: {
          operations: [
            { name: 'read', human_readable: 'Read' },
            { name: 'delete', human_readable: 'Delete' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(1)
      expect(result.errors[0]).toBe("Permission 'Delete' requires: Update")
    })

    it('should show separate error for each permission with missing requirements', () => {
      const selectedPermissions = {
        application: {
          operations: [
            { name: 'update', human_readable: 'Update' },
            { name: 'delete', human_readable: 'Delete' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(false)
      // Should have 2 errors - one for each permission missing requirements
      expect(result.errors).toHaveLength(2)
      expect(result.errors[0]).toBe("Permission 'Update' requires: Read")
      expect(result.errors[1]).toBe("Permission 'Delete' requires: Read")
      expect(result.errorsByResourceType.application).toEqual([
        "Permission 'Update' requires: Read",
        "Permission 'Delete' requires: Read",
      ])
    })
  })

  describe('with multiple resource types', () => {
    it('should validate permissions across multiple resource types', () => {
      const selectedPermissions = {
        application: {
          operations: [
            { name: 'delete', human_readable: 'Delete' },
          ],
        },
        server: {
          operations: [
            { name: 'read', human_readable: 'Read' },
            { name: 'create', human_readable: 'Create' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(1)
      expect(result.errors[0]).toContain('Delete')
      expect(result.errors[0]).toContain('requires:')
    })
  })

  describe('with edge cases', () => {
    it('should return valid for empty selection', () => {
      const selectedPermissions = {}

      const result = validateRequiredPermissions(
        selectedPermissions,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.errorsByResourceType).toEqual({})
    })

    it('should return valid for null selectedPermissions', () => {
      const result = validateRequiredPermissions(
        null as any,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.errorsByResourceType).toEqual({})
    })

    it('should return valid for undefined selectedPermissions', () => {
      const result = validateRequiredPermissions(
        undefined as any,
        mockStaticPermissions
      )

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.errorsByResourceType).toEqual({})
    })

    it('should return valid when staticPermissions is empty array', () => {
      const selectedPermissions = {
        application: {
          operations: [
            { name: 'read', human_readable: 'Read' },
          ],
        },
      }

      const result = validateRequiredPermissions(selectedPermissions, [])

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.errorsByResourceType).toEqual({})
    })

    it('should return valid for null staticPermissions', () => {
      const selectedPermissions = {
        application: {
          operations: [
            { name: 'read', human_readable: 'Read' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        null as any
      )

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.errorsByResourceType).toEqual({})
    })

    it('should return valid for undefined staticPermissions', () => {
      const selectedPermissions = {
        application: {
          operations: [
            { name: 'read', human_readable: 'Read' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        undefined as any
      )

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.errorsByResourceType).toEqual({})
    })

    it('should handle circular permission dependencies', () => {
      const circularPermissions: SdkModels.PermissionRelation[] = [
        {
          resource_type: 'circular',
          human_readable: 'Circular',
          permissions: [
            {
              name: 'action_a',
              human_readable: 'Action A',
              hint: 'Action A',
              required_permissions: [
                'circular:action_b',
              ],
            },
            {
              name: 'action_b',
              human_readable: 'Action B',
              hint: 'Action B',
              required_permissions: [
                'circular:action_a',
              ],
            },
          ],
        },
      ]

      const selectedPermissions = {
        circular: {
          operations: [
            { name: 'action_a', human_readable: 'Action A' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        circularPermissions
      )

      // Should detect missing action_b (circular dependency)
      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(1)
      expect(result.errors[0]).toContain('Action B')
    })

    it('should handle permission that requires itself', () => {
      const selfRequiringPermissions: SdkModels.PermissionRelation[] = [
        {
          resource_type: 'self',
          human_readable: 'Self',
          permissions: [
            {
              name: 'recursive',
              human_readable: 'Recursive',
              hint: 'Recursive action',
              required_permissions: [
                'self:recursive',
              ],
            },
          ],
        },
      ]

      const selectedPermissions = {
        self: {
          operations: [
            { name: 'recursive', human_readable: 'Recursive' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        selfRequiringPermissions
      )

      // Should be valid since the permission is selected (satisfies itself)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should handle non-existent required permissions gracefully', () => {
      const invalidRequiredPermissions: SdkModels.PermissionRelation[] = [
        {
          resource_type: 'broken',
          human_readable: 'Broken',
          permissions: [
            {
              name: 'action',
              human_readable: 'Action',
              hint: 'Some action',
              required_permissions: [
                'nonexistent:permission',
              ],
            },
          ],
        },
      ]

      const selectedPermissions = {
        broken: {
          operations: [
            { name: 'action', human_readable: 'Action' },
          ],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        invalidRequiredPermissions
      )

      // Should detect the missing non-existent permission
      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(1)
      expect(result.errors[0]).toContain('permission')
    })

    it('should handle permissions with empty operations array', () => {
      const selectedPermissions = {
        application: {
          operations: [],
        },
      }

      const result = validateRequiredPermissions(
        selectedPermissions,
        mockStaticPermissions
      )

      // Empty operations array means no permissions selected for this resource
      // This should be valid (no requirements to check)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })
  })
})
