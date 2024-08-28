import { SdkModels } from '@devopness/sdk-js'

const cloudProviderServiceOptionsAWSResponseMock: SdkModels.CloudProviderService =
  {
    name: 'AWS EC2',
    code: SdkModels.CloudProviderServiceCode.AwsEc2,
    provider: {
      active: true,
      code: SdkModels.ProviderCode.Aws,
      code_human_readable: 'Amazon Web Service',
      type: SdkModels.ProviderRelationTypeEnum.CloudProvider,
      type_human_readable: 'Cloud Provider',
    },
    // TODO: create regions mock
    regions: [],
    resource_types: [
      {
        devopness_resource_type: SdkModels.ResourceType.Server,
        // TODO: create input settings
        input_settings: [],
        provider_resource_type: 'instance',
        scope: SdkModels.CloudProviderServiceResourceTypeScope.Zone,
        can_keep_disk_after_delete_server: true,
        operation_custom_settings: {
          operation_human_readable: 'Delete',
          operation: 'remove',
          triggers_action: true,
        },
      },
    ],
  }

const cloudProviderServiceCodeGCPResponseMock: SdkModels.CloudProviderService =
  {
    name: 'GCP Compute Engine',
    code: SdkModels.CloudProviderServiceCode.DigitaloceanDroplet,
    provider: {
      active: true,
      code: SdkModels.ProviderCode.Gcp,
      code_human_readable: 'GCP Compute Engine',
      type: SdkModels.ProviderRelationTypeEnum.CloudProvider,
      type_human_readable: 'Cloud Provider',
    },
    // TODO: create regions mock
    regions: [],
    resource_types: [
      {
        devopness_resource_type: SdkModels.ResourceType.Server,
        // TODO: create input settings
        input_settings: [],
        provider_resource_type: 'instance',
        scope: SdkModels.CloudProviderServiceResourceTypeScope.Zone,
        can_keep_disk_after_delete_server: true,
        operation_custom_settings: {
          operation_human_readable: 'Delete',
          operation: 'remove',
          triggers_action: true,
        },
      },
    ],
  }

const cloudProviderServiceCodeDigitalOceanResponseMock: SdkModels.CloudProviderService =
  {
    name: 'DigitalOcean Droplet',
    code: SdkModels.CloudProviderServiceCode.DigitaloceanDroplet,
    provider: {
      active: true,
      code: SdkModels.ProviderCode.Digitalocean,
      code_human_readable: 'Digital Ocean',
      type: SdkModels.ProviderRelationTypeEnum.CloudProvider,
      type_human_readable: 'Cloud Provider',
    },
    // TODO: create regions mock
    regions: [],
    resource_types: [
      {
        devopness_resource_type: SdkModels.ResourceType.Server,
        // TODO: create input settings
        input_settings: [],
        provider_resource_type: 'instance',
        scope: SdkModels.CloudProviderServiceResourceTypeScope.Zone,
        can_keep_disk_after_delete_server: false,
        operation_custom_settings: {
          operation_human_readable: 'Delete',
          operation: 'remove',
          triggers_action: true,
        },
      },
    ],
  }

const cloudProviderServiceCodeSelfHostedCustomResponseMock: SdkModels.CloudProviderService =
  {
    name: 'Self Hosted Custom',
    code: SdkModels.CloudProviderServiceCode.SelfHostedCustom,
    provider: {
      active: true,
      code: 'self-hosted' as SdkModels.ProviderCode,
      code_human_readable: 'Self Hosted',
      type: SdkModels.ProviderRelationTypeEnum.CloudProvider,
      type_human_readable: 'Cloud Provider',
    },
    // TODO: create regions mock
    regions: [],
    resource_types: [
      {
        devopness_resource_type: SdkModels.ResourceType.Server,
        // TODO: create input settings
        input_settings: [],
        provider_resource_type: 'instance',
        scope: SdkModels.CloudProviderServiceResourceTypeScope.Zone,
        operation_custom_settings: {
          operation_human_readable: 'Remove',
          operation: 'remove',
          triggers_action: true,
        },
      },
    ],
  }

export {
  cloudProviderServiceOptionsAWSResponseMock,
  cloudProviderServiceCodeDigitalOceanResponseMock,
  cloudProviderServiceCodeGCPResponseMock,
  cloudProviderServiceCodeSelfHostedCustomResponseMock,
}
