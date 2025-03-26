import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { isDefined } from 'src/utils/type-guards'

/**
 * Generates a relative path to navigate back to a resource's details page
 *
 * @example
 * // For path: '/projects/123/applications/456/pipelines/789'
 * // and resourceType: 'applications'
 * // Returns: '../..' (to navigate back to applications/456)
 *
 * @param pathname - The current URL path (e.g., '/projects/123/applications/456/pipelines')
 * @param resourceTypePlural - The resource type plural to navigate back to (e.g., 'applications')
 * @returns A string of '../' segments to navigate back to the resource details, or empty string if invalid
 */
function relativePathToResourceTypeDetails({
  pathname,
  resourceTypePlural,
}: {
  pathname: string
  resourceTypePlural:
    | DevopnessResourceTypePlural
    | ResourceTypePlural
    | Omit<string, DevopnessResourceTypePlural | ResourceTypePlural>
    | undefined
}) {
  // Early return if no resource type provided
  if (!isDefined(resourceTypePlural)) return ''

  // Split path at the resource type to get segments after it
  const pathSegments = pathname.split(resourceTypePlural as string)
  const pathSegmentsAfterResourceType = pathSegments.at(1)

  // Return empty if resource type not found in path
  if (!isDefined(pathSegmentsAfterResourceType)) return ''

  // Convert remaining path segments to '../' navigation
  // e.g., '/456/pipelines/789' -> ['456', 'pipelines', '789'] -> ['..', '..'] -> '../..'
  return pathSegmentsAfterResourceType
    .split('/') // Split into segments
    .slice(2) // Remove empty first segment and ID segment
    .filter(Boolean) // Remove empty segments
    .fill('..') // Replace all segments with '..'
    .join('/') // Join with '/'
}

export { relativePathToResourceTypeDetails }
