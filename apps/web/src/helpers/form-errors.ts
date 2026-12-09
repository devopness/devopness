import type { FieldError } from 'react-hook-form-v7'

/**
 * Helper functions for managing nested permission errors in React Hook Form.
 *
 * These functions centralize the type assertion workaround needed for setting/clearing
 * errors on dynamically generated field paths (e.g., `permissions.application`).
 *
 * React Hook Form's type system doesn't support template literal types for field paths,
 * so we use type assertions in a controlled, centralized location.
 */

/**
 * Sets an error for a specific resource type's permissions.
 *
 * @param setError - React Hook Form's setError function
 * @param resourceType - The resource type (e.g., 'application', 'server')
 * @param message - The error message to display
 *
 * @example
 * setNestedPermissionError(setError, 'application', 'Missing required permissions: Read')
 */
export function setNestedPermissionError(
  setError: (...args: any[]) => void,
  resourceType: string,
  message: string
): void {
  // Type assertion needed because React Hook Form doesn't support template literal types
  // for dynamic field paths. This is safe because we know the structure of the permissions object.
  setError(`permissions.${resourceType}` as any, {
    type: 'manual',
    message,
  })
}

/**
 * Clears an error for a specific resource type's permissions.
 *
 * @param clearErrors - React Hook Form's clearErrors function
 * @param resourceType - The resource type (e.g., 'application', 'server')
 *
 * @example
 * clearNestedPermissionError(clearErrors, 'application')
 */
export function clearNestedPermissionError(
  clearErrors: (...args: any[]) => void,
  resourceType: string
): void {
  // Type assertion needed because React Hook Form doesn't support template literal types
  // for dynamic field paths. This is safe because we know the structure of the permissions object.
  clearErrors(`permissions.${resourceType}` as any)
}

/**
 * Extracts the error for a specific resource type from nested permission errors.
 *
 * @param formErrors - The form state errors object
 * @param resourceType - The resource type (e.g., 'application', 'server')
 * @returns The field error if it exists, undefined otherwise
 *
 * @example
 * const error = extractNestedPermissionError(formState.errors, 'application')
 */
export function extractNestedPermissionError(
  formErrors: Record<string, any> | undefined,
  resourceType: string
): FieldError | undefined {
  // Type assertion needed because React Hook Form uses NestedValue wrapper
  const permissionsErrors = formErrors?.permissions as
    | Record<string, FieldError>
    | undefined
  return permissionsErrors?.[resourceType]
}
