import { setupServer } from 'msw/node'

import {
  environmentHandlers,
  sslCertificatesHandlers,
  userEnvironmentHandlers,
} from './paths'

const handlers = [
  ...Object.values(sslCertificatesHandlers),
  ...Object.values(environmentHandlers),
  ...Object.values(userEnvironmentHandlers),
]

const server = setupServer(...handlers)

export default server
