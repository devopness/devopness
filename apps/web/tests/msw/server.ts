import type { RequestHandler } from 'msw'
import { setupServer } from 'msw/node'

// This is used to import all the handlers from the "paths" folder dynamically, without having to import them manually and added the to the handlers array
// only exporting the handlers in the "paths" folder automatically is added as handler to the server
import * as serverHandlers from './paths'

// This is used to spread all serverHandlers (an object of objects) into an array of items (array of RequestHandler), so setupServer can accept it
const handlers: RequestHandler[] = Array.prototype.concat(
  ...Object.values(serverHandlers).map((path) => Object.values(path))
)

const server = setupServer(...handlers)

export default server
