// this file is mainly useful while we're incrementally migrating from JavaScript to TypeScript
// use this file to declare modules for imported packages that do not provide type declaration files
// if the libraries mentioned here eventually provide type definition files, the respective
// module can safely be removed from there

declare module '*.png'
declare module '*.jpg'
declare module '*.svg'
declare module '*.gif'
declare module '*.mp4'
/**
 * This module augmentation is a workaround for 'react-hook-form' v6.x, which does not
 * support modern 'moduleResolution: bundler' correctly (missing 'types' in package.json exports).
 * It explicitly points to the library's internal index file to ensure types are resolved.
 *
 * TODO: REMOVE this and 'src/react-hook-form-compat.d.ts' after upgrading
 * 'react-hook-form' to v7+.
 */
declare module 'react-hook-form' {
  export * from '../node_modules/react-hook-form/dist/index'
}
