import type { ResourceItemData } from '@devopness/ui-react'
import { CardContent as CardContentPresentation } from '@devopness/ui-react'
import { camelCase } from 'lodash'
import { CustomDevopnessLink } from 'src/components/NavigationLink/styled'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import { useResourceList } from 'src/hooks/useResourceList'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { joinPaths } from 'src/utils/joinPaths'
import type { CamelCase } from 'src/utils/type-guards'

/**
 * The default number of resources to display in the card content
 */
const DEFAULT_RESOURCE_LIST_PREVIEW_LENGTH = 3

type CardContentProps = {
  /**
   * Base path for resource URLs
   */
  basePath: string

  /**
   * Custom path to the resource creation page, if it differs from the default `${basePath}/add`
   */
  customAddPath?: string

  /**
   * The maximum number of resources to display in the card content
   *
   * This affects the card content height, as it will reserve space for the
   * remaining resources.
   *
   * @default 3
   */
  maxLength?: number

  /**
   * The parent resource type (project, environment, etc.) of the resources to display in the card content
   */
  parentResourceType?: 'organization' | 'project' | 'environment'

  /**
   * The ID of the parent resource (project, environment, etc.)
   */
  parentResourceId: number | string

  /**
   * The Card content resource type plural
   */
  resourceTypePlural:
    | Extract<
        DevopnessResourceTypePlural,
        'environments' | 'teams' | 'roles' | 'api-tokens'
      >
    | ResourceTypePlural
}

/**
 * Fetches resources and user permissions, then renders `@devopness/ui-react`'s
 * presentational `CardContent`, wiring its internal links through
 * `CustomDevopnessLink` so navigation stays client-side.
 */
function CardContent({
  basePath,
  customAddPath,
  maxLength = DEFAULT_RESOURCE_LIST_PREVIEW_LENGTH,
  parentResourceType,
  parentResourceId,
  resourceTypePlural,
}: CardContentProps) {
  const useResourceListParams: Parameters<typeof useResourceList>[0] = {
    page: 1,
    // To avoid fetching more resources than needed for the card content,
    // we set the page size to the maximum length of the resource list preview
    perPage: maxLength,
    resourceType: resourceTypePlural,
    parentResourceType,
  }

  switch (parentResourceType) {
    case 'organization':
      useResourceListParams.ownerSlug =
        typeof parentResourceId === 'number'
          ? String(parentResourceId)
          : parentResourceId
      break

    case 'project':
      useResourceListParams.projectId = Number(parentResourceId)
      break

    case 'environment':
      useResourceListParams.environmentId = Number(parentResourceId)
      break

    default:
      // Fallback to environment for backwards compatibility
      useResourceListParams.environmentId = Number(parentResourceId)
      break
  }

  const {
    data: resources,
    isLoading: isLoadingResources,
    isError,
  } = useResourceList(useResourceListParams)[resourceTypePlural]

  const resourceTypePluralHumanReadable = camelCase(
    resourceTypePlural
  ) as CamelCase<typeof resourceTypePlural>

  // Determine permission scope based on parent resource type
  const permissionParams: Parameters<typeof useUserPermissions>[0] =
    parentResourceType === 'organization'
      ? { organizationId: parentResourceId }
      : parentResourceType === 'project'
        ? { projectId: Number(parentResourceId) }
        : parentResourceType === 'environment'
          ? { environmentId: Number(parentResourceId) }
          : {}

  const { isLoading: isLoadingUserPermissions, isUserAllowedTo } =
    useUserPermissions(permissionParams)

  // Special case: Project API tokens can only be managed by organization owner
  const isProjectApiTokens =
    resourceTypePlural === 'api-tokens' && parentResourceType === 'project'

  const { data: isProjectOwner, isLoading: isLoadingIsProjectOwner } =
    useIsProjectOwner(isProjectApiTokens ? Number(parentResourceId) : undefined)

  const isLoading =
    isLoadingResources ||
    isLoadingUserPermissions ||
    (isProjectApiTokens && isLoadingIsProjectOwner)

  // Check if user has permission to create this resource type
  const resourceTypeSingular = formatTextToSingular(resourceTypePlural)

  let userCanAddResource: boolean
  let userPermissionsErrorMessage: string | undefined

  // Special case: Project API tokens require organization owner
  if (isProjectApiTokens) {
    userCanAddResource = isLoadingIsProjectOwner || (isProjectOwner ?? false)
    userPermissionsErrorMessage = !userCanAddResource
      ? 'Only the organization owner can manage API tokens.'
      : undefined
  } else {
    userCanAddResource =
      isLoadingUserPermissions ||
      isUserAllowedTo(`${resourceTypeSingular}:create`)
    userPermissionsErrorMessage = !userCanAddResource
      ? 'You do not have permission to perform this action.'
      : undefined
  }

  const resourceItems: ResourceItemData[] = (resources ?? []).map(
    (resource) => ({
      id: resource.id,
      name: resource.name,
      url: joinPaths([
        basePath as '/',
        String(resource.id) as ':resourceId',
      ]),
    })
  )

  // Always resolve to an explicit path (normalizing slashes via `joinPaths`)
  // instead of relying on the package's naive `${basePath}/add` fallback
  const resolvedAddPath =
    customAddPath ??
    joinPaths([
      basePath as '/',
      'add',
    ])

  return (
    <CardContentPresentation
      basePath={basePath}
      customAddPath={resolvedAddPath}
      isError={isError}
      isLoading={isLoading}
      linkAs={CustomDevopnessLink}
      maxLength={maxLength}
      resourceTypeLabelPlural={label[resourceTypePluralHumanReadable]}
      resourceTypeLabelSingular={
        label[
          formatTextToSingular(resourceTypePluralHumanReadable) as CamelCase<
            typeof resourceTypePlural
          >
        ]
      }
      resources={resourceItems}
      userCanAddResource={userCanAddResource}
      userPermissionsErrorMessage={userPermissionsErrorMessage}
    />
  )
}

export { CardContent }
export type { CardContentProps }
