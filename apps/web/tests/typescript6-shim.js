/**
 * Jest still loads `typescript` through ts-jest, but this repo now uses TypeScript 7
 * for the build pipeline. ts-jest requires the older compiler API, so this preload
 * redirects only Jest-side `typescript` requests to the local `typescript6` alias.
 *
 * TODO: Remove this shim once ts-jest supports TypeScript 7 directly or Jest is
 * migrated off ts-jest.
 */
const Module = require('node:module')

const originalLoad = Module._load

Module._load = function patchedLoad(request, parent, isMain) {
  if (request === 'typescript') {
    return originalLoad.call(this, 'typescript6', parent, isMain)
  }

  return originalLoad.call(this, request, parent, isMain)
}
