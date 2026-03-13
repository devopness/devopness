import type {
  DevopnessResourceTypePlural,
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type { Params } from 'src/constants/routes'
import type { SUPPORTED_OPERATIONS } from 'src/helpers/pageHelpUrl'
import type { Pop } from 'src/utils/type-guards'

type ValidPathSegment =
  | `:${Params}`
  | ResourceTypePlural
  | 'deployments'
  | DevopnessResourceTypePlural
  | (typeof SUPPORTED_OPERATIONS)[number]
  | 'profile'
  | 'billing'
  | 'plans'
  | 'tokens'
  | 'team-invitations'
  | 'api-tokens'
  | `#${'details' | ResourceTypePlural | DevopnessResourceTypePlural}`
  | `?linked-resource-type=${string}`
  | `?${ResourceType | 'linked-resource'}-id=${string}`
  | `${Extract<(typeof SUPPORTED_OPERATIONS)[number], 'archive' | 'unarchive'>}d`

/**
 * Removes trailing slash from string literal
 *
 * @example
 *
 * RemoveTrailingSlashes<'a/b/c/'>
 * // ^? 'a/b/c'
 */
type RemoveTrailingSlashes<Path extends string> = Path extends `${infer Head}/`
  ? Head
  : Path

/**
 * Removes slash before query parameters
 *
 * @example
 *
 * RemoveSlashesBeforeParams<'a/b/c/#id'>
 * // ^? 'a/b/c#id'
 * RemoveSlashesBeforeParams<'a/b/c/?search=param'>
 * // ^? 'a/b/c?search=param'
 */
type RemoveSlashesBeforeParams<Path extends string> =
  Path extends `${infer Head}/#${infer Tail}`
    ? `${Head}#${Tail}`
    : Path extends `${infer Head}/?${infer Tail}`
      ? `${Head}?${Tail}`
      : Path

/**
 * Removes duplicated slashes from string literal
 *
 * @example
 *
 * RemoveDuplicatedSlashes<'a//b'>
 * // ^? 'a/b'
 */
type RemoveDuplicatedSlashes<Path extends string> =
  Path extends `${infer Head}//${infer Tail}`
    ? `${Head}/${RemoveDuplicatedSlashes<Tail>}`
    : Path

/**
 * Splits string in array of path segments, using slash '/' as separator
 *
 * Reverse operation of FullPath
 *
 * @example
 *
 * SplitPaths<"a/b/c">
 * // ^? ["a", "b", "c"]
 * SplitPaths<FullPath<["a", "b", "c"]>>
 * // ^? ["a", "b", "c"]
 *
 * @see src/utils/joinPaths/index.ts:FullPath
 */
type SplitPaths<
  Path extends string,
  Result extends string[] = [],
> = Path extends `${infer Head}/${infer Tail}`
  ? SplitPaths<Tail, [...Result, Head]>
  : Path extends ''
    ? Result
    : [...Result, Path]

/**
 * Minifies paths, removing segments "canceled out" by '..'
 *
 * @example
 *
 * ReducePath<'a/b/c/d/e/../../../f'>
 * // ^? 'a/b/f'
 */
type ReducePath<Path extends string> =
  Path extends `${infer Head}/${infer Body}/../${infer Tail}`
    ? Body extends `${string}/${string}`
      ? ReducePath<`${Head}/${FullPath<Pop<SplitPaths<Body>>>}/${Tail}`>
      : ReducePath<`${Head}/${Tail}`>
    : Path

/**
 * Applies multiple types at once to provide a prettier string literal
 *
 * @example
 *
 * PrettifyPath<'/projects/:id/environments/..//teams/#param/'>
 * // ^? '/projects/:id/teams#param'
 *
 * @see src/utils/joinPaths/index.ts:{
 *  RemoveSlashesBeforeParams,
 *  RemoveDuplicatedSlashes,
 *  RemoveTrailingSlashes
 *  ReducePath,
 * }
 */
type PrettifyPath<Path extends string> = RemoveSlashesBeforeParams<
  RemoveDuplicatedSlashes<RemoveTrailingSlashes<ReducePath<Path>>>
>

/**
 * Joins string array of path segments, using slash '/' as separator
 *
 * Reverse operation of SplitPaths
 *
 * @see src/utils/joinPaths/index.ts:SplitPaths
 */
type FullPath<Path extends string[]> = Path extends []
  ? ''
  : Path extends [infer Head extends string, ...infer Tail extends string[]]
    ? FullPath<Tail> extends ''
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
>(paths: Paths): PrettifyPath<FullPath<Paths>> {
  // Join paths and normalize multiple slashes
  let result = (paths as string[]).join('/').replace(/\/+/g, '/')

  // Track if path was absolute (started with /)
  const isAbsolute = result.startsWith('/')

  // Extract query params and hash to preserve them
  const queryMatch = result.match(/\?.*$/)
  const hashMatch = !queryMatch ? result.match(/#.*$/) : null
  const suffix = queryMatch?.[0] || hashMatch?.[0] || ''
  if (suffix) {
    result = result.slice(0, -suffix.length)
  }

  // Resolve '../' segments using a stack-based approach
  const segments = result.split('/').filter((seg) => seg.length > 0)
  const stack: string[] = []

  for (const segment of segments) {
    // Go up one level (remove last segment from stack)
    if (segment === '..') stack.pop()
    // Add segment to stack (ignore '.' as it means current directory)
    else if (segment !== '.') stack.push(segment)
  }

  // Reconstruct path (preserve absolute/relative nature)
  result = isAbsolute ? '/' + stack.join('/') : stack.join('/')

  // Remove trailing '/.' if present
  result = result.replace(/\/\.$/, '')

  // Add back query params and hash
  const prettifiedResult = (result + suffix) as PrettifyPath<FullPath<Paths>>

  return prettifiedResult
}

export type { ValidPathSegment }
export { joinPaths }
