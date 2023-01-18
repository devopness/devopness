import { setupServer } from 'msw/node'

import { environmentHandlers, sslCertificatesHandlers } from './paths'

const handlers = [
  ...Object.values(sslCertificatesHandlers),
  ...Object.values(environmentHandlers),
]

const server = setupServer(...handlers)

export default server
