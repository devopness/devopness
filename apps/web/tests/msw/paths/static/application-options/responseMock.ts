import type { SdkModels } from '@devopness/sdk-js'

// TODO: populate this mock with data real data
const applicationOptionsStaticMock: SdkModels.ApplicationOptions = {
  application_types: {
    private_application: {
      variables_targets: [],
    },
    public_application: {
      variables_targets: [],
    },
  },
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
  script_runners: [
    {
      value: '',
      hint: '',
      human_readable: '',
    },
  ],
}

export { applicationOptionsStaticMock }
