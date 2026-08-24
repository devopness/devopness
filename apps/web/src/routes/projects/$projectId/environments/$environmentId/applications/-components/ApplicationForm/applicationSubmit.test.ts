import { buildTemplateApplicationSubmitPayload } from './applicationSubmit'

const hermesTemplate = {
  id: 'hermes-ai-agent',
  name: 'hermes-ai-agent',
  title: 'Hermes AI Agent',
  version: 'v1',
  manifest: {
    spec: {
      inputs: [
        {
          name: 'application_name',
          type: 'string',
          required: true,
          default: 'hermes-agent',
        },
        {
          name: 'source_credential_id',
          type: 'resource',
          required: true,
          resource_requirements: {
            resource_type: 'credential',
            resource_attributes: [
              { name: 'provider_type', value: 'source_provider' },
              { name: 'provider_code', value: 'github' },
            ],
          },
        },
        {
          name: 'domain_name',
          type: 'string',
          required: true,
        },
      ],
    },
  },
} as const

describe('buildTemplateApplicationSubmitPayload', () => {
  it('builds a payload with the selected source credential and template inputs', () => {
    expect(
      buildTemplateApplicationSubmitPayload({
        template: hermesTemplate,
        formData: {
          credential_id: {
            label: 'GitHub credential',
            value: 12,
          },
          template_inputs: {
            application_name: 'hermes-agent',
            domain_name: 'hermes.devopness.com',
          },
        },
      })
    ).toEqual({
      templateId: 'hermes-ai-agent',
      templateInputs: {
        source_credential_id: 12,
        application_name: 'hermes-agent',
        domain_name: 'hermes.devopness.com',
      },
    })
  })

  it('returns undefined when the credential selection is not numeric', () => {
    expect(
      buildTemplateApplicationSubmitPayload({
        template: hermesTemplate,
        formData: {
          credential_id: {
            label: 'Add credential',
            value: 'add-credential',
          },
          template_inputs: {},
        },
      })
    ).toBeUndefined()
  })
})
