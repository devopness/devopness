import type { SdkModels } from '@devopness/sdk-js'
import { CheckBox, Input } from '@devopness/ui-react'
import type { UseFormMethods } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import { Label } from 'src/components/Forms'
import TextArea from 'src/components/Forms/TextArea'
import { isDefined } from 'src/utils/type-guards'

type InputSetting = SdkModels.ProviderInputSettings & {
  validation?: SdkModels.ProviderInputSettings['validation'] & {
    hidden?: boolean
  }
}

interface DynamicFieldRendererProps {
  inputSettings: InputSetting[]
  placeholdersByFieldName?: Record<string, string | undefined>
}

// Maps API validation types to HTML input types. The API's type names don't align with HTML:
// - API 'integer' → HTML 'number' (semantic alignment with HTML5)
// - API 'string' → single-line text input
// - API 'text' → textarea (multiline, the distinction the API makes for long-form content)
// - API 'boolean' → checkbox
enum FieldType {
  integer = 'number',
  string = 'string',
  boolean = 'boolean',
  text = 'text',
}

/**
 * Filters out hidden fields that are handled by the system (like callback_code from OAuth).
 */
function getVisibleInputSettings(inputSettings: InputSetting[]) {
  return inputSettings.filter((setting) => !setting.validation?.hidden)
}

function DynamicFieldRenderer({
  inputSettings,
  placeholdersByFieldName = {},
}: DynamicFieldRendererProps) {
  const formMethods = useFormContext()
  // Type cast required because provider input settings from the API define field names dynamically
  // (e.g., 'api_key', 'project_id') that can't be known at compile time. React Hook Form's generic
  // type parameter would require a union of all possible field names, which isn't practical here.
  // This is safe because:
  // 1. Field names come from validated API responses (SdkModels.ProviderInputSettings)
  // 2. Runtime validation happens via validationRules
  // 3. The form schema is dynamically built from inputSettings, ensuring consistency
  const genericFormMethods = formMethods as unknown as UseFormMethods

  const visibleInputSettings = getVisibleInputSettings(inputSettings)

  return (
    <>
      {visibleInputSettings.map((setting) => {
        const {
          name,
          name_human_readable,
          sensitive = false,
          validation = {},
          default_value,
        } = setting

        // Determine field type from validation.type
        const inferredType = isDefined(validation.type)
          ? FieldType[validation.type as keyof typeof FieldType]
          : FieldType.text

        // For 'string' type, use 'text' unless it's sensitive (then it becomes password via inputType below)
        // For 'text' type, render as textarea
        const actualFieldType =
          inferredType === 'string' ? 'text' : inferredType

        const placeholder = placeholdersByFieldName[name]

        const validationRules: Record<string, unknown> = {}

        if (validation.required) validationRules.required = true

        // Determine if we should use minLength/maxLength (for text) or min/max (for numbers).
        // HTML form validation uses different attributes: minLength/maxLength for text inputs,
        // min/max for number inputs. React Hook Form mirrors this for consistency with native validation.
        // Edge case: API can send validation.type='string' for fields that should be numeric inputs
        // (like port numbers), so we check both inferredType and actualFieldType to catch these cases.
        const isStringType =
          actualFieldType === 'text' ||
          (inferredType === 'string' && actualFieldType !== 'number')

        if (validation.min !== undefined) {
          if (isStringType) {
            validationRules.minLength = {
              value: validation.min,
              message: `The ${name_human_readable} value must be at least ${validation.min} characters`,
            }
          } else {
            validationRules.min = {
              value: validation.min,
              message: `The ${name_human_readable} value must be at least ${validation.min}`,
            }
          }
        }

        if (validation.max !== undefined) {
          if (isStringType) {
            validationRules.maxLength = {
              value: validation.max,
              message: `The ${name_human_readable} may not be greater than ${validation.max} characters`,
            }
          } else {
            validationRules.max = {
              value: validation.max,
              message: `The ${name_human_readable} may not be greater than ${validation.max}`,
            }
          }
        }

        // Render the appropriate field based on validation.type
        // 'text' type → textarea (multiline)
        if (actualFieldType === 'text' && validation.type === 'text') {
          return (
            <TextArea
              key={name}
              labelProps={{
                value: name_human_readable,
              }}
              name={name}
              type={actualFieldType}
              autoComplete="off"
              inputref={genericFormMethods.register(validationRules)}
              error={genericFormMethods.errors?.[name]}
              defaultValue={default_value ?? ''}
              placeholder={placeholder}
            />
          )
        }

        // 'boolean' type → checkbox
        if (actualFieldType === 'boolean') {
          // API sends boolean defaults as string 'true'/'false' or null because provider settings
          // are stored as flexible key-value JSON (which doesn't enforce types across providers).
          // Convert to actual boolean for CheckBox component.
          const defaultChecked = default_value === 'true'

          return (
            <div key={name}>
              <Label value={name_human_readable} />
              <Controller
                control={genericFormMethods.control}
                name={name}
                rules={validationRules}
                defaultValue={defaultChecked}
                render={({ ref: _ref, ...field }) => (
                  <CheckBox
                    {...field}
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    hasError={genericFormMethods.errors?.[name]}
                    isControlled={false}
                  />
                )}
              />
            </div>
          )
        }

        // Default to Input for string and number types
        // sensitive=true makes it a password field
        const inputType = sensitive
          ? 'password'
          : actualFieldType === 'number'
            ? 'number'
            : 'text'

        return (
          <Input
            key={name}
            labelProps={{
              value: name_human_readable,
            }}
            name={name}
            type={inputType}
            autoComplete={sensitive ? 'new-password' : 'off'}
            ref={genericFormMethods.register(validationRules)}
            error={genericFormMethods.errors?.[name]}
            defaultValue={default_value ?? ''}
            placeholder={placeholder}
          />
        )
      })}
    </>
  )
}

export { DynamicFieldRenderer }
export type { InputSetting }
