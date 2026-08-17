import type { SdkModels } from '@devopness/sdk-js'

const hermesAiAgentTemplateManifest = {
  apiVersion: 'templates.devopness.io/v1',
  kind: 'DevopnessTemplate',
  metadata: {
    name: 'hermes-ai-agent',
    display_name: 'Hermes AI Agent',
    description:
      'Hermes AI Agent with Docker, HTTPS-ready dashboard, and persistent shared data.',
    tags: ['ai', 'automation', 'docker', 'dashboard', 'self-hosted'],
  },
  spec: {
    inputs: [
      {
        name: 'application_name',
        title: 'Application name',
        description: 'The name Devopness will use for the Hermes application.',
        type: 'string',
        required: true,
        default: 'hermes-agent',
      },
      {
        name: 'source_credential_id',
        title: 'Source credential',
        description:
          'The GitHub credential used to clone Hermes from the source repository.',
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
        description:
          'The public domain name that will point to the Hermes dashboard.',
        type: 'string',
        required: true,
      },
      {
        name: 'dashboard_basic_auth_password',
        title: 'Dashboard password',
        description: 'Basic auth password for the Hermes dashboard.',
        type: 'string',
        required: true,
        hidden: true,
      },
    ],
  },
}

// TODO: populate language_runtimes with real data
const applicationOptionsStaticMock: SdkModels.ApplicationOptions = {
  language_runtimes: [
    {
      name: '',
      name_human_readable: '',
      engine_versions: [
        {
          version: '',
        },
      ],
      frameworks: [],
    },
  ],
  variable_targets: [],
  script_runners: [
    {
      value: '',
      hint: '',
      human_readable: '',
    },
  ],
  templates: [
    {
      id: 'hermes-ai-agent',
      name: 'hermes-ai-agent',
      title: 'Hermes AI Agent',
      description:
        'Hermes AI Agent with Docker, HTTPS-ready dashboard, and persistent shared data.',
      version: 'v1',
      manifest: hermesAiAgentTemplateManifest,
    },
  ],
}

export { applicationOptionsStaticMock, hermesAiAgentTemplateManifest }
