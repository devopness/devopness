import type { SdkModels } from '@devopness/sdk-js'
import {
  Input,
  Label,
  FormText,
  TextArea,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import { Controller, useFormContext } from 'react-hook-form'
import { MAX_RESOURCES_PER_PAGE } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { useFormValues } from 'src/hooks/useFormValues'
import { useResourceList } from 'src/hooks/useResourceList'
import { Redirect } from 'src/utils/routerRedirect'

import { SourceCredentialSelect } from './SourceCredentialSelect'
import {
  getTemplateInputs,
  getTemplateSourceCredentialInput,
  isResourceInput,
  isSourceCredentialInput,
  mapResourceRequirementsToListArgs,
} from './templateInputs'

type TemplateInputSelectValue = OptionProps<number | string> | string | number

type TemplateConfigureFormData = {
  credential_id: OptionProps<number | 'add-credential'> | null
  template_inputs?: Record<string, TemplateInputSelectValue | null>
}

type TemplateConfigureStepProps = {
  template: SdkModels.Template
  projectId: number
  environmentId: number
  organizationSlug?: string
}

/**
 * Prefer a human label so template resource options stay readable even when
 * the API omits one of the common name fields.
 */
function getResourceDisplayName(resource: unknown) {
  if (!isRecord(resource)) return ''

  if (typeof resource.name === 'string' && resource.name.length > 0) {
    return resource.name
  }

  if (typeof resource.full_name === 'string' && resource.full_name.length > 0) {
    return resource.full_name
  }

  if (typeof resource.title === 'string' && resource.title.length > 0) {
    return resource.title
  }

  return typeof resource.id === 'number' ? String(resource.id) : ''
}

/**
 * Keep the resource lookup guard local so template fields can safely inspect
 * API responses that may omit optional metadata.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Render the template-only inputs after the shared stack choice has been made.
 */
function TemplateConfigureStep({
  template,
  projectId,
  environmentId,
  organizationSlug,
}: TemplateConfigureStepProps) {
  const { formState } = useFormContext<TemplateConfigureFormData>()
  const formValues = useFormValues<TemplateConfigureFormData>()

  const templateInputs = getTemplateInputs(template.manifest)
  const sourceCredentialInput = getTemplateSourceCredentialInput(
    template.manifest
  )
  const primitiveInputs = templateInputs.filter(
    (input) => !isResourceInput(input)
  )
  const resourceInputs = templateInputs.filter(
    (input) => isResourceInput(input) && !isSourceCredentialInput(input)
  )

  const sourceCredentialProviderCode =
    sourceCredentialInput?.resource_requirements?.resource_attributes?.find(
      (attribute) => attribute.name === 'provider_code'
    )?.value

  const sourceCredentialProviderName =
    typeof sourceCredentialProviderCode === 'string' &&
    sourceCredentialProviderCode.length > 0
      ? sourceCredentialProviderCode === 'github'
        ? 'GitHub'
        : sourceCredentialProviderCode
      : 'Credential'

  /**
   * Normalize React Hook Form select values before reading resource metadata
   * from them.
   */
  const fieldValueToString = (
    value: TemplateInputSelectValue | null | undefined
  ): string | number | undefined => {
    if (value == null) return undefined

    if (isRecord(value) && 'value' in value) {
      const selectedValue = value.value
      return typeof selectedValue === 'string' ||
        typeof selectedValue === 'number'
        ? selectedValue
        : undefined
    }

    return typeof value === 'string' || typeof value === 'number'
      ? value
      : undefined
  }

  return (
    <>
      <FormText
        title={`Configure ${template.title}`}
        subTitle="Fill in the details below and Devopness will create this application, its services, and related resources."
      />

      {sourceCredentialInput && (
        <SourceCredentialSelect
          environmentId={environmentId}
          projectId={projectId}
          organizationSlug={organizationSlug}
          providerCode={
            typeof sourceCredentialProviderCode === 'string'
              ? sourceCredentialProviderCode
              : undefined
          }
          providerName={sourceCredentialProviderName}
          labelValue={`${sourceCredentialProviderName} credential`}
          helpValue={
            sourceCredentialInput.description ??
            `The ${sourceCredentialProviderName} credential used by the template.`
          }
          defaultValue={null}
        />
      )}

      {primitiveInputs.map((input) => {
        const fieldName = `template_inputs.${input.name}` as const
        const isPasswordField = Boolean(input.hidden)
        const isIntegerField = input.type === 'integer'
        const isTextAreaField = input.type === 'text'

        return (
          <div
            key={fieldName}
            style={{
              marginTop: '1rem',
            }}
          >
            <Label
              value={input.title ?? input.name}
              helpValue={input.description}
              isOptional={!input.required}
            />
            {isTextAreaField ? (
              <TemplateTextAreaField
                fieldName={fieldName}
                defaultValue={input.default}
                required={Boolean(input.required)}
                isPasswordField={isPasswordField}
                error={formState.errors?.template_inputs?.[input.name]}
              />
            ) : (
              <TemplateInputField
                fieldName={fieldName}
                defaultValue={input.default}
                required={Boolean(input.required)}
                isPasswordField={isPasswordField}
                isIntegerField={isIntegerField}
                error={formState.errors?.template_inputs?.[input.name]}
              />
            )}
          </div>
        )
      })}

      {resourceInputs.map((input) => (
        <TemplateResourceSelectField
          key={input.name}
          input={input}
          environmentId={environmentId}
          projectId={projectId}
          currentValue={fieldValueToString(
            formValues.template_inputs?.[input.name]
          )}
          error={formState.errors?.template_inputs?.[input.name]}
        />
      ))}
    </>
  )
}

type TemplateInputFieldProps = {
  fieldName: `template_inputs.${string}`
  defaultValue?: string | number
  required: boolean
  isPasswordField: boolean
  isIntegerField: boolean
  error?: Record<string, unknown>
}

function TemplateInputField({
  fieldName,
  defaultValue,
  required,
  isPasswordField,
  isIntegerField,
  error,
}: TemplateInputFieldProps) {
  const { register } = useFormContext<TemplateConfigureFormData>()

  return (
    <Input
      type={isPasswordField ? 'password' : isIntegerField ? 'number' : 'text'}
      autoComplete={isPasswordField ? 'new-password' : 'off'}
      defaultValue={defaultValue ?? ''}
      error={error}
      {...register(fieldName, {
        required,
      })}
    />
  )
}

type TemplateTextAreaFieldProps = {
  fieldName: `template_inputs.${string}`
  defaultValue?: string | number
  required: boolean
  isPasswordField: boolean
  error?: Record<string, unknown>
}

function TemplateTextAreaField({
  fieldName,
  defaultValue,
  required,
  isPasswordField,
  error,
}: TemplateTextAreaFieldProps) {
  const { register } = useFormContext<TemplateConfigureFormData>()

  return (
    <TextArea
      autoComplete={isPasswordField ? 'new-password' : 'off'}
      defaultValue={defaultValue ?? ''}
      error={error}
      {...register(fieldName, {
        required,
      })}
    />
  )
}

type TemplateResourceSelectFieldProps = {
  input: ReturnType<typeof getTemplateInputs>[number]
  environmentId: number
  projectId: number
  currentValue: string | number | undefined
  error?: Record<string, unknown>
}

function TemplateResourceSelectField({
  input,
  environmentId,
  projectId,
  currentValue,
  error,
}: TemplateResourceSelectFieldProps) {
  const { control, clearErrors } = useFormContext<TemplateConfigureFormData>()
  const { pathname } = useLocation()
  const returnTo = `${pathname}${window.location.search}`

  const resourceArgs = mapResourceRequirementsToListArgs(
    input.resource_requirements
  )

  const resourceList = useResourceList({
    environmentId,
    resourceType: resourceArgs.resourceTypePlural,
    page: 1,
    perPage: MAX_RESOURCES_PER_PAGE,
    options: {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    },
    ...(resourceArgs.provider ? { provider: resourceArgs.provider } : {}),
    ...(resourceArgs.type ? { type: resourceArgs.type } : {}),
  })

  const resourceHook = resourceList[
    resourceArgs.resourceTypePlural as keyof typeof resourceList
  ] as {
    data: unknown[]
    isLoading: boolean
  }

  const resources = resourceHook.data ?? []
  const isLoading = resourceHook.isLoading

  const options = [
    ...resources.map((resource) => ({
      label: getResourceDisplayName(resource),
      value:
        isRecord(resource) && typeof resource.id === 'number'
          ? resource.id
          : Number((resource as { id?: number | string }).id),
    })),
    buildAddNewResourceTypeOption({
      resourceType: input.resource_requirements?.resource_type as Parameters<
        typeof buildAddNewResourceTypeOption
      >[0]['resourceType'],
      customLabel: input.title ?? input.name,
    }),
  ]

  if (typeof currentValue === 'string' && currentValue.startsWith('add-')) {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/${resourceArgs.resourceTypePlural}/add`}
        search={{
          returnTo,
        }}
      />
    )
  }

  return (
    <div
      style={{
        marginTop: '1rem',
      }}
    >
      <Label
        value={input.title ?? input.name}
        helpValue={input.description}
        isOptional={!input.required}
      />
      <Controller
        control={control}
        render={({ field: { name, onBlur, onChange, value }, fieldState }) => {
          const selectedValue = options.find((option) => {
            if (isRecord(value) && 'value' in value) {
              return option.value === value.value
            }
            return option.value === value
          })

          return (
            <Select<number | string>
              options={options}
              error={fieldState.error ?? error}
              isLoading={isLoading}
              placeholder="Select..."
              name={name}
              onBlur={onBlur}
              onChange={(event) => {
                clearErrors(`template_inputs.${input.name}` as const)
                onChange(event)
              }}
              value={selectedValue}
            />
          )
        }}
        name={`template_inputs.${input.name}` as const}
        rules={{
          required: Boolean(input.required),
        }}
        defaultValue={null}
      />
    </div>
  )
}

export { TemplateConfigureStep }
export type { TemplateConfigureStepProps }
