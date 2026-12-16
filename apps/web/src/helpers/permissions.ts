import type { SdkModels } from '@devopness/sdk-js'

/**
 * Type representing selected permissions in role forms.
 * Maps resource types to their selected operations.
 */
export type SelectedPermissions = Record<
  string,
  {
    operations: Array<{ name: string; human_readable: string }>
  }
>

interface ValidationResult {
  isValid: boolean
  errors: string[]
  errorsByResourceType: Record<string, string[]>
}

interface PermissionMaps {
  requirements: Map<string, string[]>
  humanReadable: Map<string, string>
  resourceTypeHumanReadable: Map<string, string>
}

/**
 * The separator used in permission keys between resource type and operation.
 */
export const PERMISSION_KEY_SEPARATOR = ':' as const

/**
 * Builds a permission key from resource type and operation name.
 *
 * @param resourceType - The resource type (e.g., 'application', 'server')
 * @param operation - The operation name (e.g., 'read', 'update', 'delete')
 * @returns Permission key in format "resource_type:operation"
 *
 * @example
 * buildPermissionKey('application', 'read') // => 'application:read'
 * buildPermissionKey('server', 'update') // => 'server:update'
 */
export function buildPermissionKey(
  resourceType: string,
  operation: string
): string {
  return `${resourceType}${PERMISSION_KEY_SEPARATOR}${operation}`
}

/**
 * Parses a permission key into its resource type and operation components.
 *
 * @param key - Permission key in format "resource_type:operation"
 * @returns Object with resourceType and operation properties
 * @throws Error if key format is invalid
 *
 * @example
 * parsePermissionKey('application:read') // => { resourceType: 'application', operation: 'read' }
 * parsePermissionKey('server:update') // => { resourceType: 'server', operation: 'update' }
 */
export function parsePermissionKey(key: string): {
  resourceType: string
  operation: string
} {
  const parts = key.split(PERMISSION_KEY_SEPARATOR)

  if (parts.length !== 2) {
    throw new Error(
      `Invalid permission key format: "${key}". Expected format: "resource_type:operation"`
    )
  }

  const [resourceType, operation] = parts

  if (!resourceType || !operation) {
    throw new Error(
      `Invalid permission key format: "${key}". Both resource type and operation must be non-empty`
    )
  }

  return { resourceType, operation }
}

/**
 * Validates if a string is a valid permission key format.
 *
 * @param key - String to validate
 * @returns true if valid permission key format, false otherwise
 *
 * @example
 * isValidPermissionKey('application:read') // => true
 * isValidPermissionKey('invalid') // => false
 * isValidPermissionKey('too:many:parts') // => false
 */
export function isValidPermissionKey(key: string): boolean {
  try {
    parsePermissionKey(key)
    return true
  } catch {
    return false
  }
}

/**
 * Builds a set of all selected permission keys in format "resource_type:operation".
 *
 * @param selectedPermissions - The selected permissions from the form
 * @returns Set of permission keys (e.g., "application:read", "server:update")
 */
function buildPermissionSet(
  selectedPermissions: SelectedPermissions
): Set<string> {
  const permissionSet = new Set<string>()

  Object.entries(selectedPermissions).forEach(
    ([resourceType, { operations }]) => {
      operations.forEach(({ name }) => {
        permissionSet.add(buildPermissionKey(resourceType, name))
      })
    }
  )

  return permissionSet
}

/**
 * Builds lookup maps for permission metadata from static permissions data.
 *
 * @param staticPermissions - Permission relations from the API
 * @returns Object containing three maps for requirements, human-readable names, and resource types
 */
function buildPermissionMaps(
  staticPermissions: SdkModels.PermissionRelation[]
): PermissionMaps {
  const requirements = new Map<string, string[]>()
  const humanReadable = new Map<string, string>()
  const resourceTypeHumanReadable = new Map<string, string>()

  staticPermissions.forEach(
    ({ resource_type, human_readable: resourceName, permissions }) => {
      resourceTypeHumanReadable.set(resource_type, resourceName)

      permissions.forEach(
        ({ name, human_readable: permissionName, required_permissions }) => {
          const permissionKey = buildPermissionKey(resource_type, name)
          humanReadable.set(permissionKey, permissionName)

          if (required_permissions && required_permissions.length > 0) {
            requirements.set(permissionKey, required_permissions)
          }
        }
      )
    }
  )

  return { requirements, humanReadable, resourceTypeHumanReadable }
}

export const getMissingRequiredPermissions = (
  permission: string,
  selectedPermissions: SelectedPermissions,
  staticPermissions: SdkModels.PermissionRelation[]
) => {
  const selected = buildPermissionSet(selectedPermissions)
  const { requirements, humanReadable, resourceTypeHumanReadable } =
    buildPermissionMaps(staticPermissions)
  const visited = new Set([permission])
  const dependencies = []

  // A Set visits newly added keys once, even for shared or circular requirements.
  for (const key of visited) {
    for (const required of requirements.get(key) ?? []) {
      const label = humanReadable.get(required)
      if (visited.has(required) || label === undefined) continue

      visited.add(required)
      if (selected.has(required)) continue

      const { resourceType, operation } = parsePermissionKey(required)
      dependencies.push({
        resourceType,
        resourceName:
          resourceTypeHumanReadable.get(resourceType) ?? resourceType,
        operation: { name: operation, human_readable: label },
      })
    }
  }

  return dependencies
}

interface PermissionError {
  permission: string
  missingRequired: string[]
}

/**
 * Finds all missing required permissions for the selected permissions.
 *
 * @param selectedPermissionSet - Set of selected permission keys
 * @param requirementsMap - Map of permission keys to their required permissions
 * @returns Map of resource types to arrays of permission errors
 */
function findMissingPermissions(
  selectedPermissionSet: Set<string>,
  requirementsMap: Map<string, string[]>
): Map<string, PermissionError[]> {
  const errorsByResourceType = new Map<string, PermissionError[]>()

  selectedPermissionSet.forEach((permission) => {
    const requiredPermissions = requirementsMap.get(permission)

    if (requiredPermissions && requiredPermissions.length > 0) {
      const missingPermissions = requiredPermissions.filter(
        (required) => !selectedPermissionSet.has(required)
      )

      if (missingPermissions.length > 0) {
        const { resourceType } = parsePermissionKey(permission)

        if (!errorsByResourceType.has(resourceType)) {
          errorsByResourceType.set(resourceType, [])
        }

        errorsByResourceType.get(resourceType)!.push({
          permission,
          missingRequired: missingPermissions,
        })
      }
    }
  })

  return errorsByResourceType
}

/**
 * Formats validation errors into human-readable messages.
 *
 * @param errorsByResourceType - Map of resource types to permission errors
 * @param humanReadableMap - Map of permission keys to human-readable names
 * @param resourceTypeMap - Map of resource types to human-readable names
 * @returns Object with formatted error messages
 */
function formatErrorMessages(
  errorsByResourceType: Map<string, PermissionError[]>,
  humanReadableMap: Map<string, string>,
  resourceTypeMap: Map<string, string>
): Pick<ValidationResult, 'errors' | 'errorsByResourceType'> {
  const errors: string[] = []
  const errorsByResourceTypeFormatted: Record<string, string[]> = {}

  errorsByResourceType.forEach((permissionErrors, resourceType) => {
    const resourceName = resourceTypeMap.get(resourceType) || resourceType
    const resourceErrors: string[] = []

    permissionErrors.forEach(({ permission, missingRequired }) => {
      const permissionName =
        humanReadableMap.get(permission) ||
        parsePermissionKey(permission).operation

      const missingNames = missingRequired
        .map((missing) => {
          const name = humanReadableMap.get(missing)
          if (name) return name
          // Fallback: parse the key and use the operation name
          const { operation } = parsePermissionKey(missing)
          return operation
        })
        .sort()

      const errorMessage = `Permission '${permissionName}' requires: ${missingNames.join(', ')}`

      errors.push(errorMessage)
      resourceErrors.push(errorMessage)
    })

    errorsByResourceTypeFormatted[resourceType] = resourceErrors
  })

  return { errors, errorsByResourceType: errorsByResourceTypeFormatted }
}

/**
 * Validates that all required permissions are included when selecting permissions for a role.
 *
 * This ensures permission dependencies are satisfied. For example, if a permission like
 * 'application:delete' requires 'application:read' and 'application:update', this function
 * will check that all three are selected.
 *
 * @param selectedPermissions - Object mapping resource types to their selected operations
 * @param staticPermissions - Array of permission relations from the API containing requirements
 * @returns Object with isValid flag and array of error messages
 */
function validateRequiredPermissions(
  selectedPermissions: SelectedPermissions,
  staticPermissions: SdkModels.PermissionRelation[]
): ValidationResult {
  // Guard: Return valid result if no permissions selected (empty selection is valid)
  if (!selectedPermissions || Object.keys(selectedPermissions).length === 0) {
    return {
      isValid: true,
      errors: [],
      errorsByResourceType: {},
    }
  }

  // Guard: Return valid result if no static permissions data (cannot validate without metadata)
  if (!staticPermissions || staticPermissions.length === 0) {
    return {
      isValid: true,
      errors: [],
      errorsByResourceType: {},
    }
  }

  const permissionSet = buildPermissionSet(selectedPermissions)
  const maps = buildPermissionMaps(staticPermissions)
  const missingByResourceType = findMissingPermissions(
    permissionSet,
    maps.requirements
  )
  const { errors, errorsByResourceType } = formatErrorMessages(
    missingByResourceType,
    maps.humanReadable,
    maps.resourceTypeHumanReadable
  )

  return {
    isValid: errors.length === 0,
    errors,
    errorsByResourceType,
  }
}

export { validateRequiredPermissions }
export type { ValidationResult }
