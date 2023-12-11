import { setupServer } from 'msw/node'

import {
  environmentHandlers,
  sslCertificatesHandlers,
  userEnvironmentHandlers,
  serverHandlers,
  resourceLinkHandlers,
  networkRulesOptionsStaticHandlers,
  cloudProviderServiceOptionsStaticHandlers,
  serverOptionsStaticHandlers,
} from './paths'

const handlers = [
  ...Object.values(sslCertificatesHandlers),
  ...Object.values(environmentHandlers),
  ...Object.values(userEnvironmentHandlers),
  ...Object.values(serverHandlers),
  ...Object.values(resourceLinkHandlers),
  ...Object.values(networkRulesOptionsStaticHandlers),
  ...Object.values(cloudProviderServiceOptionsStaticHandlers),
  ...Object.values(serverOptionsStaticHandlers),
]

const server = setupServer(...handlers)

export default server
