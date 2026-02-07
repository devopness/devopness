import { Fragment, useRef } from 'react'
import { Alert, Button, getColor, Skeleton, Tooltip } from '@devopness/ui-react'
import { camelCase } from 'lodash'
import NavigationLink from 'src/components/NavigationLink'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { formatTextToSingular } from 'src/helpers/format'
import { useIsOverflowing } from 'src/hooks/useIsOverflowing'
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
   * The maximum number of resources to display in the card content
   *
   * This affects the card content height, as it will reserve space for the
   * remaining resources.
   *
   * @default 3
   */
  maxLength?: number
  /**
   * The ID of the parent resource (project, environment, etc.)
   */
  parentResourceId: RouteParams['projectId'] | RouteParams['environmentId']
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
  maxLength = DEFAULT_RESOURCE_LIST_PREVIEW_LENGTH,
  parentResourceId,
  resourceTypePlural,
}: CardContentProps) {
  const {
    data,
    isLoading: isLoadingResources,
    isError,
  } = useResourceList({
    resourceType: resourceTypePlural,
    page: 1,
    projectId: int(parentResourceId),
    environmentId: int(parentResourceId),
  })[resourceTypePlural]

  const resourceTypePluralHumanReadable = camelCase(
    resourceTypePlural
  ) as CamelCase<typeof resourceTypePlural>
  const { isLoading: isLoadingUserPermissions, isUserAllowedTo } =
    useUserPermissions()

  /**
   * Whether the resource type is a project resource type
   *
   * TODO: This is a temporary solution to avoid loading user permissions for
   * project resource types.
   *
   * After RBAC changes this can be updated to check if the user has access to
   * the resource type.
   *
   * @see {@link https://devopness.atlassian.net/browse/DVN-9026 | "RBAC - Permitir team members gerir projects e environments"}
   */
  const isProjectResourceType = (
    [
      'environments',
      'teams',
      'roles',
      'api-tokens',
    ] as unknown as TypeGuardReadonlyArray<ResourceTypePlural>
  ).includes(resourceTypePlural)
  const isLoading =
    isLoadingResources || (!isProjectResourceType && isLoadingUserPermissions)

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

  const isEmpty = !isLoadingResources && data.length === 0
  const canUserAddResource =
    isProjectResourceType ||
    isLoadingUserPermissions ||
    isUserAllowedTo(`${formatTextToSingular(resourceTypePlural)}:create`)

  if (isEmpty) {
    return (
      <AddResource
        basePath={basePath}
        resourceTypePlural={resourceTypePlural}
        userPermissionsErrors={
          !canUserAddResource
            ? {
                message: 'Only users with required permissions can manage',
              }
            : undefined
        }
      />
    )
  }

  // Truncate the resource list to the maximum length
  const resources = data.slice(0, maxLength)
  // Calculate the number of empty slots to fill the rest of the list
  const emptySlotsCount = maxLength - Math.min(data.length, maxLength)
  // Create an array of empty slots to fill the rest of the list, if needed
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
            isLoading={isLoading}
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
  'basePath' | 'resourceTypePlural'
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
  userPermissionsErrors,
  ...props
}: AddResourceProps) {
  const resourceTypePlural = camelCase(props.resourceTypePlural) as CamelCase<
    typeof props.resourceTypePlural
  >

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
              to={joinPaths([
                basePath as '/',
                'add',
              ])}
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
