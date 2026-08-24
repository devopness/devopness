/**
 * This file keeps type resolution working for 'react-hook-form' v6.x.
 * TypeScript 6 with `moduleResolution: bundler` does not resolve the package
 * correctly because the package does not expose `types` in `exports`.
 * Mapping the package to this file in `tsconfig.json` forces the declaration
 * file we need.
 *
 * TODO: Upgrade 'react-hook-form' to v7+ and remove this file and its mapping
 * in `tsconfig.json`.
 */
import * as RHF from '../node_modules/react-hook-form/dist/index'

declare module 'react-hook-form' {
  export = RHF
}
