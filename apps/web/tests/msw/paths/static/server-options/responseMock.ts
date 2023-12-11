import { SdkModels } from '@devopness/sdk-js'

const serverOptionsStaticMock: SdkModels.ServerOptions = {
  variables_targets: [
    {
      name: SdkModels.VariableTarget.SysctlConf,
      name_human_readable: 'Sysctl Conf',
      hint: 'Sysctl conf hint',
    },
  ],
}

export { serverOptionsStaticMock }
