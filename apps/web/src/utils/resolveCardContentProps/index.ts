import type { CardContentProps, ResourceItemData } from '@devopness/ui-react'
import { joinPaths } from 'src/utils/joinPaths'

type ResolveCardContentPropsParams = {
  basePath: string
  customAddPath?: string
  maxLength?: number
  /**
   * Singular resource type, used to build the `${resourceType}:create`
   * permission key (e.g. `application`)
   */
  resourceType: string
  resourceTypeLabelSingular: string
  resourceTypeLabelPlural: string
  resources: { id: number | string; name: string }[] | undefined
  isLoadingResources: boolean
  isLoadingPermissions: boolean
  isError: boolean
  isUserAllowedTo: (permission: string) => boolean
  /**
   * Overrides the default `${resourceType}:create` permission check.
   * Used for the project-API-tokens special case, where only the
   * organization owner may manage tokens.
   */
  isProjectOwner?: {
    data: boolean | undefined
    isLoading: boolean
  }
}

/**
 * Derives the props `@devopness/ui-react`'s presentational `CardContent`
 * needs, from already-fetched resource/permission data. Pure function, no
 * hooks — callers are responsible for fetching.
 */
const resolveCardContentProps = ({
  basePath,
  customAddPath,
  maxLength,
  resourceType,
  resourceTypeLabelSingular,
  resourceTypeLabelPlural,
  resources,
  isLoadingResources,
  isLoadingPermissions,
  isError,
  isUserAllowedTo,
  isProjectOwner,
}: ResolveCardContentPropsParams): Omit<CardContentProps, 'linkAs'> => {
  let userCanAddResource: boolean
  let userPermissionsErrorMessage: string | undefined
  let isLoadingUserPermissions = isLoadingPermissions

  // Special case: Project API tokens can only be managed by organization owner
  if (isProjectOwner) {
    isLoadingUserPermissions = isLoadingPermissions || isProjectOwner.isLoading
    userCanAddResource =
      isProjectOwner.isLoading || (isProjectOwner.data ?? false)
    userPermissionsErrorMessage = !userCanAddResource
      ? `Only the organization owner can manage ${resourceTypeLabelPlural}.`
      : undefined
  } else {
    userCanAddResource =
      isLoadingPermissions || isUserAllowedTo(`${resourceType}:create`)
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

  return {
    basePath,
    customAddPath: resolvedAddPath,
    isError,
    isLoading: isLoadingResources || isLoadingUserPermissions,
    maxLength,
    resourceTypeLabelPlural,
    resourceTypeLabelSingular,
    resources: resourceItems,
    userCanAddResource,
    userPermissionsErrorMessage,
  }
}

export { resolveCardContentProps }
export type { ResolveCardContentPropsParams }
