import { SdkModels } from '@devopness/sdk-js'

const subnetCreateMock: SdkModels.SubnetNetworkCreate = {
  name: 'Test Subnet',
  type: SdkModels.SubnetType.Public,
  credential_id: 1,
  provision_input: {
    settings: {
      cidr_block: '237.84.2.178/24',
      zone: 'us-east-1a',
      region: 'us-east-1',
      region_human_readable: 'US East (N. Virginia)',
    },
  },
}

export { subnetCreateMock }
