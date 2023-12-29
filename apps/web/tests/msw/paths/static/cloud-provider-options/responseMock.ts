import { SdkModels } from '@devopness/sdk-js'

// TODO: populate this mock with more data
const cloudProviderOptionsStaticMock: SdkModels.CloudProviderOptionsRelation[] =
  [
    {
      code: SdkModels.StaticCloudProviderCode.Aws,
      name: 'Amazon Web Services',
      hint: 'Cloud services provided by Amazon Web Services',
      logo_url: '',
      supported_resource_types: [],
      cloud_services: [],
      settings: {},
    },
  ]

export { cloudProviderOptionsStaticMock }
