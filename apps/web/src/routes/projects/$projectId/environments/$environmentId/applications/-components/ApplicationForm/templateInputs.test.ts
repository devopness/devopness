import {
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
} from './templateInputs'

const hermesManifest = {
  metadata: {
    tags: ['ai', 'docker'],
  },
  spec: {
    inputs: [
      {
        name: 'application_name',
        title: 'Application name',
        type: 'string',
        required: true,
        default: 'hermes-agent',
      },
      {
        name: 'source_credential_id',
        title: 'Source credential',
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
        title: 'Domain name',
        type: 'string',
        required: true,
      },
      {
        name: 'dashboard_basic_auth_password',
        type: 'string',
        required: true,
        hidden: true,
      },
    ],
  },
}

const n8nIntegerCredentialInput = {
  name: 'source_credential_id',
  type: 'integer',
  required: true,
  resource_requirements: {
    resource_type: 'credential',
    resource_attributes: [
      { name: 'provider_type', value: 'source_provider' },
      { name: 'provider_code', value: 'github' },
    ],
  },
}

describe('templateInputs', () => {
  it('reads spec.inputs from a manifest', () => {
    expect(
      getTemplateInputs(hermesManifest).map((input) => input.name)
    ).toEqual([
      'application_name',
      'source_credential_id',
      'domain_name',
      'dashboard_basic_auth_password',
    ])
  })

  it('treats resource_requirements as a resource input even when type is integer', () => {
    expect(isResourceInput(n8nIntegerCredentialInput)).toBe(true)
    expect(isSourceCredentialInput(n8nIntegerCredentialInput)).toBe(true)
  })

  it('builds defaults for primitive inputs only', () => {
    expect(buildDefaultTemplateInputs(hermesManifest)).toEqual({
      application_name: 'hermes-agent',
    })
  })

  it('splits primitive and resource inputs', () => {
    expect(
      getTemplatePrimitiveInputs(hermesManifest).map((input) => input.name)
    ).toEqual([
      'application_name',
      'domain_name',
      'dashboard_basic_auth_password',
    ])
    expect(
      getTemplateResourceInputs(hermesManifest).map((input) => input.name)
    ).toEqual(['source_credential_id'])
    expect(getTemplateSourceCredentialInput(hermesManifest)?.name).toBe(
      'source_credential_id'
    )
  })

  it('builds configure-step validation fields', () => {
    expect(buildTemplateInputValidationFields(hermesManifest)).toEqual([
      'credential_id',
      'template_inputs.application_name',
      'template_inputs.domain_name',
      'template_inputs.dashboard_basic_auth_password',
    ])
  })

  it('maps resource requirements to list hook args', () => {
    expect(
      mapResourceRequirementsToListArgs(
        n8nIntegerCredentialInput.resource_requirements
      )
    ).toEqual({
      resourceTypePlural: 'credentials',
      provider: 'github',
      type: 'source_provider',
    })
  })

  it('finds a catalog template by id', () => {
    const templates = [
      {
        id: 'hermes-ai-agent',
        name: 'hermes-ai-agent',
        title: 'Hermes AI Agent',
        version: 'v1',
      },
    ]

    expect(findTemplateById(templates, 'hermes-ai-agent')?.title).toBe(
      'Hermes AI Agent'
    )
    expect(findTemplateById(templates, 'missing')).toBeUndefined()
  })

  it('builds template input submission values with resource ids omitted from the flat payload', () => {
    expect(
      buildTemplateInputSubmissionValues(hermesManifest, {
        application_name: 'hermes-agent',
        domain_name: 'hermes.devopness.com',
        dashboard_basic_auth_password: 'secret',
        source_credential_id: {
          label: 'GitHub credential',
          value: 12,
        },
      })
    ).toEqual({
      application_name: 'hermes-agent',
      domain_name: 'hermes.devopness.com',
      dashboard_basic_auth_password: 'secret',
    })
  })
})
