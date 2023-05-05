import { z } from 'zod'

import { envVariables } from './env.mjs'

declare global {
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envVariables> {}
  }
}
