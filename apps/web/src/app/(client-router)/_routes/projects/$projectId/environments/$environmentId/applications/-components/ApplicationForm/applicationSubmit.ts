import type { SdkModels } from '@devopness/sdk-js'
import type { OptionProps } from 'src/components/Forms'
import { isDefined } from 'src/utils/type-guards'

import {
  buildTemplateInputSubmissionValues,
  getTemplateSourceCredentialInput,
} from './templateInputs'

type TemplateConfigureInputValue =
  | OptionProps<number | string>
  | string
  | number
  | null
  | undefined

type TemplateConfigureSubmitFormData = {
  credential_id: OptionProps<number | 'add-credential'> | null
  template_inputs?: Record<string, TemplateConfigureInputValue>
}

type BuildTemplateApplicationSubmitPayloadArgs = {
  template: SdkModels.Template
  formData: TemplateConfigureSubmitFormData
}

type BuildTemplateApplicationSubmitPayload = {
  templateId: string
  templateInputs: Record<string, string | number>
}

/**
 * Keep the template submit path thin by centralizing the credential and
 * template-input normalization here.
 *
 * The template flow only submits once the template manifest has a source
 * credential input and the form has a numeric credential selection.
 */
function buildTemplateApplicationSubmitPayload({
  template,
  formData,
}: BuildTemplateApplicationSubmitPayloadArgs):
  | BuildTemplateApplicationSubmitPayload
  | undefined {
  const sourceCredentialInput = getTemplateSourceCredentialInput(
    template.manifest
  )

  if (!isDefined(sourceCredentialInput)) return undefined

  const credentialValue = formData?.credential_id?.value
  const credentialId =
    typeof credentialValue === 'number'
      ? credentialValue
      : typeof credentialValue === 'string' &&
          credentialValue !== 'add-credential'
        ? Number(credentialValue)
        : undefined

  if (!Number.isFinite(credentialId)) return undefined

  const resolvedCredentialId = credentialId as number
  const templateInputs = buildTemplateInputSubmissionValues(
    template.manifest,
    formData.template_inputs ?? {}
  )

  return {
    templateId: template.id,
    templateInputs: {
      [sourceCredentialInput.name]: resolvedCredentialId,
      ...templateInputs,
    },
  }
}

export type {
  BuildTemplateApplicationSubmitPayload,
  TemplateConfigureSubmitFormData,
}
export { buildTemplateApplicationSubmitPayload }
