import type { SdkModels } from '@devopness/sdk-js'

// TODO: populate this mock with data real data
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
  templates: [],
}

export { applicationOptionsStaticMock }
