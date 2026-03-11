import { useCallback } from 'react'
import type { OptionProps } from '@components/Forms'
import { Select } from '@components/Forms'
import { ErrorMessage } from '@devopness/ui-react'
import type { FieldError } from 'react-hook-form'
import { clearNestedPermissionError } from 'src/helpers/form-errors'

interface PermissionSelectCellProps {
  resourceType: string
  humanReadable: string
  options: OptionProps<string>[]
  // Using `any` because React Hook Form wraps the actual type in NestedValue<>
  // and adds additional properties (resource_type, human_readable) that aren't
  // part of the validation type. The runtime shape is correct.
  selectedPermissions: any
  permissionError: FieldError | undefined
  clearErrors: (...args: any[]) => void
  setValue: (...args: any[]) => void
}

/**
 * Cell component for rendering permission selection dropdown in the permissions table.
 *
 * This component handles:
 * - Displaying multi-select dropdown for permission operations
 * - Showing inline validation errors
 * - Clearing errors when user makes changes
 * - Updating form state with selected permissions
 *
 * @param props - Component props
 * @returns Select component with permission options
 */
function PermissionSelectCell({
  resourceType,
  humanReadable,
  options,
  selectedPermissions,
  permissionError,
  clearErrors,
  setValue,
}: PermissionSelectCellProps) {
  const handleChange = useCallback(
    (selectedOptions: any) => {
      // Clear error for this specific resource type when user makes a change
      clearNestedPermissionError(clearErrors, resourceType)

      if (!selectedOptions) return

      // Update form state with selected permissions
      setValue('permissions', {
        ...selectedPermissions,
        [resourceType]: {
          human_readable: humanReadable,
          resource_type: resourceType,
          operations: Array.isArray(selectedOptions)
            ? selectedOptions.map(({ label, value }: any) => ({
                human_readable: label,
                name: value,
              }))
            : [],
        },
      })
    },
    [
      clearErrors,
      humanReadable,
      resourceType,
      selectedPermissions,
      setValue,
    ]
  )

  const defaultValue =
    selectedPermissions?.[resourceType]?.operations.map(
      ({ human_readable: opName, name }: any) => ({
        label: opName ?? '',
        value: name,
      })
    ) ?? []

  // Split multi-line error messages into separate error lines.
  // We always render custom errors instead of passing to Select because:
  // 1. Validation can return multiple errors per resource type (e.g., multiple permissions missing requirements)
  // 2. Each error needs to be displayed on its own line for clarity
  // 3. Using ErrorMessage component ensures consistent styling with other form errors
  const errorMessages =
    permissionError?.message?.split('\n').filter(Boolean) || []

  return (
    <div
      data-resource-type={resourceType}
      data-has-error={!!permissionError}
      style={{
        paddingTop: errorMessages.length > 0 ? '0.2rem' : undefined,
      }}
    >
      <Select
        isMulti
        key={resourceType}
        options={options}
        onChange={handleChange}
        defaultValue={defaultValue}
        menuPortalTarget={typeof window !== 'undefined' ? document.body : null}
        menuPosition="fixed"
      />
      {errorMessages.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.2rem',
            paddingBottom: '0.2rem',
          }}
        >
          {errorMessages.map((msg, index) => (
            <ErrorMessage
              key={index}
              error={{ message: msg, type: 'manual' }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { PermissionSelectCell }
export type { PermissionSelectCellProps }
