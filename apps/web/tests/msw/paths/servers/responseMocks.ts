import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'

import { userEnvironmentMock } from '../users/environments/responseMocks'
import { userMock } from '../users/responseMock'

const hostName = faker.internet.domainWord()
const osVersion = faker.helpers.enumValue(SdkModels.CloudOsVersionCode)

const getOsInfo = (
  osVersion: SdkModels.CloudOsVersionCode
): SdkModels.OperatingSystemVersion => {
  switch (osVersion) {
    case SdkModels.CloudOsVersionCode.Centos7:
      return {
        name: '7 (Core)',
        code_name: 'Core',
        version: '7',
        os_version_code: SdkModels.CloudOsVersionCode.Centos7,
        os_version_code_human_readable: 'CentOS 7 (Core)',
        released_at: '2014-07-07',
        end_standard_support_at: '2020-08-06',
        end_of_life_at: '2024-06-30',
      }
    case SdkModels.CloudOsVersionCode.Ubuntu2204:
      return {
        name: '22.04 LTS (Jammy Jellyfish)',
        code_name: 'Jammy Jellyfish',
        version: '22.04',
        os_version_code: SdkModels.CloudOsVersionCode.Ubuntu2204,
        os_version_code_human_readable: 'Ubuntu 22.04 LTS (Jammy Jellyfish)',
        released_at: '2022-04-21',
        end_standard_support_at: '2027-04-01',
        end_of_life_at: '2032-04-01',
      }
    case SdkModels.CloudOsVersionCode.Ubuntu2004:
      return {
        name: '20.04 LTS (Focal Fossa)',
        code_name: 'Focal Fossa',
        version: '20.04',
        os_version_code: SdkModels.CloudOsVersionCode.Ubuntu2004,
        os_version_code_human_readable: 'Ubuntu 20.04 LTS (Focal Fossa)',
        released_at: '2020-04-23',
        end_standard_support_at: '2025-04-01',
        end_of_life_at: '2030-04-01',
      }
    case SdkModels.CloudOsVersionCode.Ubuntu1804:
      return {
        name: '18.04 LTS (Bionic Beaver)',
        code_name: 'Bionic Beaver',
        version: '18.04',
        os_version_code: SdkModels.CloudOsVersionCode.Ubuntu1804,
        os_version_code_human_readable: 'Ubuntu 18.04 LTS (Bionic Beaver)',
        released_at: '2018-04-26',
        end_standard_support_at: '2023-06-01',
        end_of_life_at: '2028-04-01',
      }
    case SdkModels.CloudOsVersionCode.Ubuntu2404:
      return {
        name: '24.04 LTS (Noble Numbat)',
        code_name: 'Noble Numbat',
        version: '24.04',
        os_version_code: SdkModels.CloudOsVersionCode.Ubuntu2404,
        os_version_code_human_readable: 'Ubuntu 24.04 LTS (Noble Numbat)',
        released_at: '2024-04-25',
        end_standard_support_at: '2029-04-01',
        end_of_life_at: '2034-04-01',
      }
  }

  return null as any
}
const os = getOsInfo(osVersion)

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
  id: faker.number.int({
    min: 1,
    max: 10,
  }),
  name: faker.string.sample(),
  type: 'server',
  spec: {
    // TODO: create a blueprint services mock
    services: [],
  },
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.past().toISOString(),
}

const provisionInputMock = {
  subnet_id: faker.number.int({
    min: 1,
    max: 10,
  }),
  cloud_service_code:
    providerInfo?.cloud_service_code as SdkModels.ServerCloudServiceCode,
  settings: {
    region: 'some-region',
    instance_type: 'some-instance-type',
    os_version_code: osVersion,
    storage_size: faker.number.int({
      min: 1,
      max: 10,
    }),
    instance_spec: {
      vcpus: 2,
      memory: 8192,
    },
  },
} as SdkModels.ServerProvisionInput
const serverResponseMock: SdkModels.Server = {
  id: 1,
  created_by: 1,
  name: hostName,
  hostname: hostName,
  provider_name: providerInfo?.provider_name as string,
  provider_name_human_readable:
    providerInfo?.provider_name_human_readable as string,
  cloud_service_code:
    providerInfo?.cloud_service_code as SdkModels.ServerCloudServiceCode,
  ip_address: faker.internet.ipv4(),
  ssh_port: 22,
  os: os,
  os_version_code: osVersion,
  active: true,
  status: SdkModels.ServerStatus.Running,
  max_parallel_actions: faker.number.int({
    min: 0,
    max: 10,
  }),
  blueprint: blueprintMock,
  // TODO: create a server last action mock
  last_action: null,
  // TODO: create a environment mock and don't use the userEnvironmentMock
  environment: userEnvironmentMock[0],
  // TODO: create a server project mock
  project: null,
  created_by_user: userMock,
  provision_input: provisionInputMock,
  server_region: (provisionInputMock.settings as any)?.region,
  credential: null,
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.past().toISOString(),
} as any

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
  blueprintMock,
  getOsInfo,
  provisionInputMock,
  serverResponseAWSMock,
  serverResponseDigitaloceanMock,
  serverResponseGcpMock,
  serverResponseMock,
  serverResponseSelfHostedMock,
}
