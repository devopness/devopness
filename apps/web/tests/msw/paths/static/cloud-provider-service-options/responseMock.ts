import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'

const cloudProviderServiceOptionsAWSResponseMock: SdkModels.CloudProviderService =
  {
    name: 'AWS EC2',
    code: SdkModels.CloudProviderServiceCode.AwsEc2,
    cloud_provider: {
      code: SdkModels.CloudProviderCode.Aws,
      hint: 'aws',
      logo_url: faker.image.url(),
      name: 'Amazon Web Services',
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
    cloud_provider: {
      code: SdkModels.CloudProviderCode.Gcp,
      hint: 'gcp',
      logo_url: faker.image.url(),
      name: 'Google Cloud Platform',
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
    cloud_provider: {
      code: SdkModels.CloudProviderCode.Digitalocean,
      hint: 'digitalocean',
      logo_url: faker.image.url(),
      name: 'DigitalOcean',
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
    cloud_provider: {
      code: 'self-hosted',
      hint: 'self-hosted',
      logo_url: faker.image.url(),
      name: 'Self Hosted',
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
