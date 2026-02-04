import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'
import { capitalize } from 'lodash'

const availableProtocols = [
  SdkModels.NetworkRuleProtocol.Any,
  SdkModels.NetworkRuleProtocol.Tcp,
  SdkModels.NetworkRuleProtocol.Udp,
  SdkModels.NetworkRuleProtocol.Icmp,
]
const networkRuleOptionsStaticMock: SdkModels.NetworkRuleOptions = {
  protocols: availableProtocols.map((protocol) => {
    const availablePorts = faker.number.int({
      min: 0,
      max: 65535,
    })
    return {
      value: protocol,
      human_readable: capitalize(protocol),
      defaults: {
        port: availablePorts,
      },
    }
  }),
  directions: [
    {
      hint: 'Some super cool hint for inbound',
      human_readable: capitalize(SdkModels.NetworkRuleDirection.Inbound),
      value: SdkModels.NetworkRuleDirection.Inbound,
    },
    {
      hint: 'Some super cool hint for outbound',
      human_readable: capitalize(SdkModels.NetworkRuleDirection.Outbound),
      value: SdkModels.NetworkRuleDirection.Outbound,
    },
  ],
}

export { networkRuleOptionsStaticMock }
