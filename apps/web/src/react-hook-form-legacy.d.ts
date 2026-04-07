/**
 * This file serves as a legacy type redirection for 'react-hook-form' v6.x.
 * When using 'moduleResolution: bundler' in TypeScript 6.0, the package's
 * lack of 'types' field in its 'exports' map prevents standard resolution.
 * By mapping the package to this file in 'tsconfig.json', we force the use
 * of the correct declaration file.
 *
 * THIS IS A TEMPORARY WORKAROUND.
 * TODO: Upgrade 'react-hook-form' to v7+ and remove this file and its mapping in 'tsconfig.json'.
 */
import * as RHF from '../node_modules/react-hook-form/dist/index'

declare module 'react-hook-form' {
  export = RHF
}
