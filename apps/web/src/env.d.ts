import type { z } from 'zod'

import type { envVariables } from './env.mjs'

declare global {
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envVariables> {}
  }
}
