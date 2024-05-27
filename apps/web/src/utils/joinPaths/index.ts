import path from 'path'

import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type { Params } from 'src/constants/routes'
import type { SUPPORTED_OPERATIONS } from 'src/helpers/pageHelpUrl'

type ValidPathSegment =
  | `:${Params}`
  | ResourceTypePlural
  | 'deployments'
  | DevopnessResourceTypePlural
  | (typeof SUPPORTED_OPERATIONS)[number]
  | 'profile'
  | 'billing'
  | 'team-invitations'
  | `#${'details' | ResourceTypePlural | DevopnessResourceTypePlural}`
  | `${Extract<(typeof SUPPORTED_OPERATIONS)[number], 'archive' | 'unarchive'>}d`

type FullPath<Path extends string[]> = Path extends []
  ? ''
  : Path extends [infer Head extends string, ...infer Tail extends string[]]
    ? Head extends `${infer HeadWithoutTrailingSlash}/`
      ? FullPath<Tail> extends ''
        ? `${HeadWithoutTrailingSlash}`
        : `${HeadWithoutTrailingSlash}/${FullPath<Tail>}`
      : FullPath<Tail> extends ''
        ? `${Head}`
        : `${Head}/${FullPath<Tail>}`
    : never

/**
 * Join paths and enforces the usage of previously declared Params, ResourceTypes, Operations
 *
 * @example
 *
 * joinPaths([':unknownParam']) // Type '":unknownParam"' is not assignable to type 'ValidPathSegment | `${string}/${string}`'
 * joinPaths([':resourceType',':resourceId','variables']) // ok => ":resourceType/:resourceId/variables"
 *
 * @see src/constants/routes:ValidPathSegment type for available options
 */
function joinPaths<
  Segment extends ValidPathSegment | `${string}/${string}`,
  const Paths extends Array<Segment>,
>(paths: Paths): FullPath<Paths> {
  return path.join(...(paths as string[])).replace('/#', '#') as FullPath<Paths>
}

export type { ValidPathSegment }
export { joinPaths }
