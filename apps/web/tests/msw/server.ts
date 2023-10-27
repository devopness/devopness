import { setupServer } from 'msw/node'

import {
  environmentHandlers,
  sslCertificatesHandlers,
  userEnvironmentHandlers,
  networkRulesOptionsStaticHandlers,
} from './paths'

const handlers = [
  ...Object.values(sslCertificatesHandlers),
  ...Object.values(environmentHandlers),
  ...Object.values(userEnvironmentHandlers),
  ...Object.values(networkRulesOptionsStaticHandlers),
]

const server = setupServer(...handlers)

export default server
