import type { SdkModels } from '@devopness/sdk-js'
import { isDefined } from 'src/utils/type-guards'

/**
 * Keep the template helpers narrowly focused on manifest parsing so the form
 * can consume static catalog data without duplicating validation logic.
 */
type TemplateResourceAttribute = {
  name?: string
  value?: unknown
}

type TemplateResourceRequirements = {
  resource_type?: string
  resource_attributes?: TemplateResourceAttribute[]
}

type TemplateInput = {
  name: string
  title?: string
  description?: string
  type?: string
  required?: boolean
  hidden?: boolean
  default?: string | number
  resource_requirements?: TemplateResourceRequirements
}

type TemplateManifest = {
  metadata?: {
    tags?: string[]
  }
  spec?: {
    inputs?: TemplateInput[]
  }
}

type ResourceListArgs = {
  resourceTypePlural: string
  provider?: string
  type?: string
}

type TemplateFormInputValue =
  | string
  | number
  | { label?: string; value: string | number }

/**
 * Treat malformed manifests as empty payloads instead of throwing, because
 * the template catalog should never take the add flow down if one entry drifts.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Normalize an unknown manifest payload into the small structure used by the
 * form helpers below.
 */
function asTemplateManifest(manifest: unknown): TemplateManifest {
  if (!isRecord(manifest)) return {}

  return manifest as TemplateManifest
}

/**
 * Read and normalize template inputs from the manifest payload.
 */
function getTemplateInputs(manifest: unknown): TemplateInput[] {
  const inputs = asTemplateManifest(manifest).spec?.inputs

  if (!Array.isArray(inputs)) return []

  return inputs.filter(
    (input): input is TemplateInput =>
      isRecord(input) && typeof input.name === 'string' && input.name.length > 0
  )
}

/**
 * Detect template manifest inputs backed by a Devopness resource.
 */
function isResourceInput(input: TemplateInput): boolean {
  return isDefined(input.resource_requirements)
}

/**
 * Read a single resource attribute without repeating optional chaining at each
 * call site.
 */
function getResourceAttributeValue(
  input: TemplateInput,
  attributeName: string
): unknown {
  return input.resource_requirements?.resource_attributes?.find(
    (attribute) => attribute.name === attributeName
  )?.value
}

/**
 * Find the template input that selects the source credential.
 */
function isSourceCredentialInput(input: TemplateInput): boolean {
  if (!isResourceInput(input)) return false

  return (
    input.resource_requirements?.resource_type === 'credential' &&
    getResourceAttributeValue(input, 'provider_type') === 'source_provider'
  )
}

/**
 * Return the template input used to select the source credential, if any.
 */
function getTemplateSourceCredentialInput(
  manifest: unknown
): TemplateInput | undefined {
  return getTemplateInputs(manifest).find(isSourceCredentialInput)
}

/**
 * Return only the primitive inputs from a template manifest.
 */
function getTemplatePrimitiveInputs(manifest: unknown): TemplateInput[] {
  return getTemplateInputs(manifest).filter((input) => !isResourceInput(input))
}

/**
 * Return only the resource-backed inputs from a template manifest.
 */
function getTemplateResourceInputs(manifest: unknown): TemplateInput[] {
  return getTemplateInputs(manifest).filter(isResourceInput)
}

/**
 * Build default values for primitive template inputs.
 */
function buildDefaultTemplateInputs(
  manifest: unknown
): Record<string, string | number> {
  const defaults: Record<string, string | number> = {}

  for (const input of getTemplateInputs(manifest)) {
    if (isResourceInput(input)) continue
    if (!isDefined(input.default)) continue

    defaults[input.name] = input.default
  }

  return defaults
}

/**
 * Normalize a template input value into the payload shape expected by the API.
 */
function unwrapTemplateInputValue(
  value: TemplateFormInputValue | null | undefined
): string | number | undefined {
  if (!isDefined(value)) return undefined

  if (isRecord(value) && 'value' in value) {
    const selectedValue = value.value

    if (
      typeof selectedValue === 'string' ||
      typeof selectedValue === 'number'
    ) {
      if (
        typeof selectedValue === 'string' &&
        selectedValue.startsWith('add-')
      ) {
        return undefined
      }

      return selectedValue
    }
  }

  if (typeof value === 'string' || typeof value === 'number') {
    if (typeof value === 'string' && value.startsWith('add-')) {
      return undefined
    }

    return value
  }

  return undefined
}

/**
 * Build the flat payload sent when confirming a template application.
 */
function buildTemplateInputSubmissionValues(
  manifest: unknown,
  templateInputs: Record<string, TemplateFormInputValue | null | undefined> = {}
): Record<string, string | number> {
  const submissionValues: Record<string, string | number> = {}

  for (const input of getTemplateInputs(manifest)) {
    if (isSourceCredentialInput(input)) continue

    const rawValue = unwrapTemplateInputValue(templateInputs[input.name])

    if (!isDefined(rawValue)) continue

    submissionValues[input.name] =
      input.type === 'integer' && typeof rawValue === 'string'
        ? Number(rawValue)
        : rawValue
  }

  return submissionValues
}

/**
 * Build the list of field names that need validation for template inputs.
 */
function buildTemplateInputValidationFields(manifest: unknown): string[] {
  const fields: string[] = []

  if (getTemplateInputs(manifest).some(isSourceCredentialInput)) {
    fields.push('credential_id')
  }

  for (const input of getTemplateInputs(manifest)) {
    if (isSourceCredentialInput(input)) continue
    if (!input.required) continue

    fields.push(`template_inputs.${input.name}`)
  }

  return fields
}

/**
 * Map a singular resource type to the collection name expected by the list
 * hook used for resource-backed inputs.
 */
function toResourceTypePlural(resourceType: string): string {
  if (resourceType.endsWith('s')) return resourceType

  return `${resourceType}s`
}

/**
 * Convert resource requirements metadata into list-hook filters.
 */
function mapResourceRequirementsToListArgs(
  resourceRequirements: TemplateResourceRequirements | undefined
): ResourceListArgs {
  const resourceType = resourceRequirements?.resource_type ?? ''
  const attributes = Object.fromEntries(
    (resourceRequirements?.resource_attributes ?? [])
      .filter(
        (attribute): attribute is { name: string; value: unknown } =>
          typeof attribute.name === 'string'
      )
      .map((attribute) => [attribute.name, attribute.value])
  )

  const provider =
    typeof attributes.provider_code === 'string'
      ? attributes.provider_code
      : undefined
  const type =
    typeof attributes.provider_type === 'string'
      ? attributes.provider_type
      : undefined

  return {
    resourceTypePlural: toResourceTypePlural(resourceType),
    provider,
    type,
  }
}

/**
 * Find a template by id within the static application catalog.
 */
function findTemplateById(
  templates: SdkModels.Template[] | undefined,
  templateId: string | undefined
): SdkModels.Template | undefined {
  if (!isDefined(templates) || !isDefined(templateId)) return undefined

  return templates.find((template) => template.id === templateId)
}

export type { TemplateInput, TemplateManifest, TemplateResourceRequirements }
export {
  buildDefaultTemplateInputs,
  buildTemplateInputSubmissionValues,
  buildTemplateInputValidationFields,
  findTemplateById,
  getTemplateInputs,
  getTemplatePrimitiveInputs,
  getTemplateResourceInputs,
  getTemplateSourceCredentialInput,
  isResourceInput,
  isSourceCredentialInput,
  mapResourceRequirementsToListArgs,
}
