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
      defaults: { port: availablePorts },
    }
  }),
  // TODO: create a mock for directions
  directions: [],
}

export { networkRuleOptionsStaticMock }
