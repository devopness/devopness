import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'

import { userEnvironmentMock } from '../users/environments/responseMocks'
import { userMock } from '../users/responseMock'

const hostName = faker.internet.domainWord()
const osVersion = faker.helpers.enumValue(SdkModels.CloudOsVersionCode)
const getProviderInfo = (providerName: SdkModels.StaticCloudProviderCode) => {
  switch (providerName) {
    case SdkModels.StaticCloudProviderCode.Aws:
      return {
        provider_name: SdkModels.StaticCloudProviderCode.Aws,
        provider_name_human_readable: 'Amazon Web Services',
        cloud_service_code: SdkModels.ServerCloudServiceCode.AwsEc2,
      }
    case SdkModels.StaticCloudProviderCode.SelfHosted:
      return {
        provider_name: SdkModels.StaticCloudProviderCode.SelfHosted,
        provider_name_human_readable: 'VPS/Self-hosted',
        cloud_service_code: SdkModels.ServerCloudServiceCode.SelfHostedCustom,
      }
    case SdkModels.StaticCloudProviderCode.Gcp:
      return {
        provider_name: SdkModels.StaticCloudProviderCode.Gcp,
        provider_name_human_readable: 'Google Cloud Platform',
        cloud_service_code: SdkModels.ServerCloudServiceCode.GcpGce,
      }
    case SdkModels.StaticCloudProviderCode.Digitalocean:
      return {
        provider_name: SdkModels.StaticCloudProviderCode.Digitalocean,
        provider_name_human_readable: 'DigitalOcean',
        cloud_service_code:
          SdkModels.ServerCloudServiceCode.DigitaloceanDroplet,
      }
  }
}
const providerInfo = getProviderInfo(
  faker.helpers.enumValue(SdkModels.StaticCloudProviderCode)
)

const blueprintMock: SdkModels.ServerBlueprint = {
  id: faker.number.int({ min: 1, max: 10 }),
  name: faker.string.sample(),
  type: 'server',
  spec: {
    // TODO: create a blueprint services mock
    services: [],
  },
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.past().toISOString(),
}
const provisionInputMock: SdkModels.ServerProvisionInput = {
  subnet_id: faker.number.int({ min: 1, max: 10 }),
  cloud_service_code:
    providerInfo.cloud_service_code as unknown as SdkModels.ServerCloudServiceCode,
  credential_id: faker.number.int({ min: 1, max: 10 }),
  settings: {
    region: 'some-region',
    instance_type: 'some-instance-type',
    os_version_code: osVersion,
    storage_size: faker.number.int({ min: 1, max: 10 }),
  },
}
const serverResponseMock: SdkModels.Server = {
  id: 1,
  created_by: 1,
  name: hostName,
  hostname: hostName,
  provider_name: providerInfo.provider_name,
  provider_name_human_readable: providerInfo.provider_name_human_readable,
  cloud_service_code: providerInfo.cloud_service_code,
  ip_address: faker.internet.ipv4(),
  ssh_port: 22,
  os_version_code: osVersion,
  active: true,
  status: SdkModels.ActionStatus.Completed,
  max_parallel_actions: faker.number.int({ min: 0, max: 10 }),
  blueprint: blueprintMock,
  // TODO: create a server last action mock
  last_action: null,
  // TODO: create a environment mock and don't use the userEnvironmentMock
  environment: userEnvironmentMock[0],
  // TODO: create a server project mock
  project: null,
  created_by_user: userMock,
  provision_input: provisionInputMock,
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.past().toISOString(),
}

const serverResponseAWSMock: SdkModels.Server = {
  ...serverResponseMock,
  id: 2,
  name: 'aws-server',
  hostname: 'aws-server',
  provider_name: SdkModels.StaticCloudProviderCode.Aws,
  provider_name_human_readable: 'Amazon Web Services',
  cloud_service_code: SdkModels.ServerCloudServiceCode.AwsEc2,
}

const serverResponseSelfHostedMock: SdkModels.Server = {
  ...serverResponseMock,
  id: 3,
  name: 'self-hosted-server',
  hostname: 'self-hosted-server',
  provider_name: SdkModels.StaticCloudProviderCode.SelfHosted,
  provider_name_human_readable: 'VPS/Self-hosted',
  cloud_service_code: SdkModels.ServerCloudServiceCode.SelfHostedCustom,
}

const serverResponseGcpMock: SdkModels.Server = {
  ...serverResponseMock,
  id: 4,
  name: 'gcp-server',
  hostname: 'gcp-server',
  provider_name: SdkModels.StaticCloudProviderCode.Gcp,
  provider_name_human_readable: 'Google Cloud Platform',
  cloud_service_code: SdkModels.ServerCloudServiceCode.GcpGce,
}

const serverResponseDigitaloceanMock: SdkModels.Server = {
  ...serverResponseMock,
  id: 5,
  name: 'digitalocean-server',
  hostname: 'digitalocean-server',
  provider_name: SdkModels.StaticCloudProviderCode.Digitalocean,
  provider_name_human_readable: 'DigitalOcean',
  cloud_service_code: SdkModels.ServerCloudServiceCode.DigitaloceanDroplet,
}

export {
  serverResponseMock,
  serverResponseAWSMock,
  blueprintMock,
  provisionInputMock,
  serverResponseSelfHostedMock,
  serverResponseGcpMock,
  serverResponseDigitaloceanMock,
}
