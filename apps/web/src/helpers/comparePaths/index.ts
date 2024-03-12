import { zip } from 'lodash'

import int from 'src/utils/int'
import { isDefined, isValidAction as isValidId } from 'src/utils/type-guards'

/**
 * Compares pathnames, matching ValidPathSegments following the rules below:
 *
 * 1. Explicit path segments must match
 *
 * > comparePaths('projects', 'projects') // => true
 * > comparePaths('projects', 'profile') // => false
 *
 * 2. Id terminated Params (/*Id/), must be a valid id
 * @see src/utils/joinPaths.ts:ValidPathSegment
 * @see src/utils/type-guards:isValidAction
 *
 * > comparePaths(':resourceId', '123') // => true
 * > comparePaths(':resourceId', 'invalidId') // => false
 *
 * 2. All Params, except /*Id/, must be strings
 *
 * > comparePaths(':resourceType', 'servers') // => true
 * > comparePaths(':resourceType', '123') // => false
 *
 * @example
 *
 * > comparePaths(
 *  '/projects/:projectId/environments/:environmentId/:resourceType/actions',
 *  '/projects/1/environments/2/servers/actions'
 * ) // => true
 */
function comparePaths<const ExpectedPath extends string>(
  expected: ExpectedPath,
  target: string
): target is ExpectedPath {
  const expectedPathSegments = expected.split('/')
  const targetPathSegments = target.split('/')

  // strip blank segments at the end
  while (targetPathSegments[targetPathSegments.length - 1] === '') {
    targetPathSegments.pop()
  }

  const validationPerPathSegment = zip(
    expectedPathSegments,
    targetPathSegments
  ).map(
    ([
      expected,
      segment,
    ]) => validatePathSegment(expected, segment ?? '')
  )

  return validationPerPathSegment.every(Boolean)
}

function validatePathSegment(expected: string | undefined, segment: string) {
  if (!isDefined(expected)) return false

  // e.g: :resourceId
  if (expected.startsWith(':') && expected.endsWith('Id')) {
    return isValidId(int(segment))
  }

  // e.g: :resourceType
  if (expected.startsWith(':')) {
    return !isValidId(int(segment)) && segment.length > 0
  }

  // explicit path segment
  return expected === segment
}

export { comparePaths }
