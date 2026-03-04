import { Fragment, useRef } from 'react'
import { Alert, Button, getColor, Skeleton, Tooltip } from '@devopness/ui-react'
import { camelCase } from 'lodash'
import NavigationLink from 'src/components/NavigationLink'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { formatTextToSingular } from 'src/helpers/format'
import { useIsOverflowing } from 'src/hooks/useIsOverflowing'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import { useResourceList } from 'src/hooks/useResourceList'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import type { CamelCase, TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

import {
  StyledAddResourceContainer,
  StyledDivider,
  StyledResourceList,
  StyledResourceName,
} from './CardContent.styled'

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
 * Card content component for displaying a list of resources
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

  if (isError) {
    return (
      <StyledResourceList
        style={{
          alignItems: 'center',
          minHeight: '9.875rem',
        }}
      >
        <Alert
          alertDescription={`Failed to load ${resourceTypePluralHumanReadable}`}
          noPadding
          type="error"
        />
      </StyledResourceList>
    )
  }

  // Show loading skeleton while resources or permissions are loading
  if (isLoading) {
    return (
      <StyledResourceList>
        {Array(maxLength)
          .fill(undefined)
          .map((_, index) => (
            <Fragment key={`skeleton_${index}`}>
              <ResourceItem
                resource={undefined}
                basePath={basePath}
                isLoading
                maxLength={maxLength}
              />
              {index < maxLength - 1 && <StyledDivider />}
            </Fragment>
          ))}
      </StyledResourceList>
    )
  }

  const isEmpty = resources.length === 0

  // Check if user has permission to create this resource type
  const resourceTypeSingular = formatTextToSingular(resourceTypePlural)

  let canUserAddResource: boolean
  let userPermissionsErrors: { message: string } | undefined

  // Special case: Project API tokens require organization owner
  if (isProjectApiTokens) {
    canUserAddResource = isLoadingIsProjectOwner || (isProjectOwner ?? false)
    userPermissionsErrors = !canUserAddResource
      ? {
          message: 'Only the organization owner can manage API tokens.',
        }
      : undefined
  } else {
    canUserAddResource =
      isLoadingUserPermissions ||
      isUserAllowedTo(`${resourceTypeSingular}:create`)
    userPermissionsErrors = !canUserAddResource
      ? {
          message: 'You do not have permission to perform this action.',
        }
      : undefined
  }

  if (isEmpty) {
    return (
      <AddResource
        basePath={basePath}
        customAddPath={customAddPath}
        resourceTypePlural={resourceTypePlural}
        userPermissionsErrors={userPermissionsErrors}
      />
    )
  }

  /**
   * Calculate the number of empty slots to fill the rest of the list
   */
  const emptySlotsCount = maxLength - resources.length

  /**
   * Create an array of empty slots to fill the rest of the list, if needed
   */
  const emptySlots = Array(emptySlotsCount).fill(undefined) as undefined[]

  // Combine the resources and empty slots
  const allResources = [
    ...resources,
    ...emptySlots,
  ]

  return (
    <StyledResourceList>
      {allResources.map((resource, index) => (
        <Fragment key={resource?.id ?? `$resource_item_${index}`}>
          <ResourceItem
            resource={resource}
            basePath={basePath}
            isLoading={isLoadingResources}
            maxLength={maxLength}
          />
          {index < maxLength - 1 && <StyledDivider />}
        </Fragment>
      ))}
    </StyledResourceList>
  )
}

type AddResourceProps = Pick<
  CardContentProps,
  'basePath' | 'resourceTypePlural' | 'customAddPath'
> & {
  /**
   * The errors that occurred when checking user permissions
   */
  userPermissionsErrors?: {
    /**
     * The error message
     */
    message: string
  }
}

/**
 * Add Resource component
 */
function AddResource({
  basePath,
  customAddPath,
  userPermissionsErrors,
  ...props
}: AddResourceProps) {
  const resourceTypePlural = camelCase(props.resourceTypePlural) as CamelCase<
    typeof props.resourceTypePlural
  >

  /**
   * The path to navigate to when adding a new resource.
   * Defaults to `${basePath}/add` but can be overridden by the `customAddPath` prop.
   */
  const pathToNavigateTo =
    customAddPath ??
    joinPaths([
      basePath as '/',
      'add',
    ])

  return (
    <StyledAddResourceContainer>
      <span
        style={{
          color: getColor('blue.950'),
        }}
      >{`No ${label[resourceTypePlural]}`}</span>
      <Tooltip title={userPermissionsErrors?.message ?? ''}>
        <ConditionalWrapper
          condition={!isDefined(userPermissionsErrors)}
          wrapper={(children) => (
            <NavigationLink
              hideUnderline
              hideUnderlineOnHover
              style={{
                display: 'block',
                marginRight: 'auto',
              }}
              to={pathToNavigateTo}
            >
              {children}
            </NavigationLink>
          )}
        >
          <Button
            buttonType="outlinedSecondary"
            color={getColor('purple.800')}
            noMargin
            noPointerEvents={isDefined(userPermissionsErrors)}
            disabled={isDefined(userPermissionsErrors)}
            style={{
              alignItems: 'start',
              cursor: isDefined(userPermissionsErrors)
                ? 'not-allowed'
                : 'pointer',
              fontSize: '0.813rem',
              height: 'auto',
            }}
            typeSize="medium"
          >
            {`+ add ${label[formatTextToSingular(resourceTypePlural)].toLowerCase()}`}
          </Button>
        </ConditionalWrapper>
      </Tooltip>
    </StyledAddResourceContainer>
  )
}

type ResourceItemProps = {
  /**
   * The resource to display
   */
  resource:
    | ReturnType<
        typeof useResourceList
      >[CardContentProps['resourceTypePlural']]['data'][number]
    | undefined
  /**
   * The base path to resource details URL
   */
  basePath: string
  /**
   * Whether the resource is loading
   */
  isLoading?: boolean
  /**
   * The maximum number of resources to display in the card content
   */
  maxLength: number
}

function ResourceItem({
  resource,
  basePath,
  isLoading,
  maxLength,
}: ResourceItemProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const isOverflowing = useIsOverflowing(elementRef)

  if (isLoading) {
    return (
      <StyledResourceName
        data-testid={`resource-item-${resource?.id}-skeleton`}
        $disableHover
      >
        <Skeleton
          widthPercent={90}
          heightPercent={100}
          borderRadius={2}
        />
      </StyledResourceName>
    )
  }

  if (!resource) {
    return <StyledResourceName $disableHover />
  }

  return (
    <Tooltip
      title={resource.name}
      disableHover={!isOverflowing}
    >
      <NavigationLink
        hideUnderline
        to={joinPaths([
          basePath as '/',
          String(resource.id) as ':resourceId',
        ])}
        style={{
          marginRight: 'auto',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        <StyledResourceName ref={elementRef}>
          {resource.name}
        </StyledResourceName>
      </NavigationLink>
    </Tooltip>
  )
}

export { CardContent }
export type { CardContentProps }
