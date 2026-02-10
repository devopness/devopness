'use client'

import React, { useCallback, useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Alert } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@tanstack/react-router'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import { DetailsContent } from 'src/components/ViewDetails'
import { IGNORED_OPERATIONS_ACTIONS_MENU } from 'src/constants/action'
import {
  formatResourceTypePluralToHumanReadable,
  formatResourceTypePluralToSingular,
  resourceTypeHumanReadable as label,
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { formatTextToSingular } from 'src/helpers/format'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useResourceList } from 'src/hooks/useResourceList'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import { useUser } from 'src/services/hooks/user/user'
import { useTeamInvitation } from 'src/services/hooks/userTeamInvitations'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { removeOwnerSlugFromPath } from 'src/utils/removeOwnerSlugFromPath'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { Redirect } from 'src/utils/router-redirect'
import { textDefinitions } from 'src/utils/text-definitions'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

import { EmptyPage, resourceTypePluralToDescription } from './emptyPage'
import {
  EnvironmentTypeHumanReadable,
  getResourceId,
  getResourceProjectId,
  getResourceTeam,
  ResourceCidrBlock,
  ResourceCommand,
  ResourceCreatedByUser,
  ResourceCredential,
  ResourceCurrentVersion,
  ResourceDirection,
  ResourceFrequency,
  ResourceIpAddress,
  ResourceLastActionStatus,
  ResourceName,
  ResourceNetworkRegion,
  ResourceNetworkRulePort,
  ResourceProtocol,
  ResourceProvider,
  ResourceRepository,
  ResourceServerRegion,
  ResourceSslCertificate,
  ResourceStack,
  ResourceStatus,
  ResourceTeamInvitationStatus,
  ResourceVirtualHosts,
} from './utils'

const DEFAULT_EMPTY_TABLE_IMAGE = getImageAssetURLFor('applications_module.svg')

type ResourcesSummaryPageParams = Pick<
  RouteParams,
  | 'projectId'
  | 'environmentId'
  | 'resourceType'
  | 'teamId'
  | 'networkId'
  | 'ownerSlug'
>

const USER_EXCLUSIVE_RESOURCES = [
  'user-team-invitations',
  'projects',
] as const satisfies Array<keyof ReturnType<typeof useResourceList>>

const OWNER_EXCLUSIVE_RESOURCES = [
  'team-memberships',
  'roles',
  'members',
  'invitations',
  'teams',
] as const satisfies Array<keyof ReturnType<typeof useResourceList>>

const TEAMS_SUBRESOURCES = [
  'invitations',
  'members',
]

// Added an optional `resourceType` prop to pass the value directly to ResourcesSummary.
// This allows the project summary route to use an absolute path instead of the generic
// `:resourceType` param, which was causing routing conflicts in the Router.
// For example, `/profile` was being incorrectly matched by the generic `:resourceType` route,
// preventing the correct page from rendering.
type ResourcesSummaryProps = {
  /**
   * Used to override the resource type from the URL param
   */
  resourceType?: string
  projectId?: number | string
  environmentId?: number | string
  teamId?: number | string
  networkId?: number | string
  ownerSlug?: string
}

/*
 * Handles resource type extraction for legacy routes using Reach Router and
 * new Next.js App Router.
 * This function checks if the current route is a profile team invitations route
 * and extracts the resource type accordingly.
 */
function handleLegacyResourceType(
  props: ResourcesSummaryProps
): Partial<ResourcesSummaryPageParams> {
  const { resourceType } = props
  const currentPathname = usePathname()
  const isProfileRoute = !!currentPathname?.startsWith('/profile')
  const isProfileTeamInvitationsRoute =
    isProfileRoute && resourceType === 'user-team-invitations'

  if (!isProfileTeamInvitationsRoute) {
    const legacyParameters = useParams({
      strict: false,
    }) as ResourcesSummaryPageParams

    // Use props if available, otherwise fall back to legacy params
    const projectId = props.projectId
      ? String(props.projectId)
      : legacyParameters.projectId
    const environmentId = props.environmentId
      ? String(props.environmentId)
      : legacyParameters.environmentId
    const teamId = props.teamId ? String(props.teamId) : legacyParameters.teamId
    const networkId = props.networkId
      ? String(props.networkId)
      : legacyParameters.networkId
    const ownerSlugParam = props.ownerSlug
      ? String(props.ownerSlug)
      : legacyParameters.ownerSlug

    // Fallback: Extract ownerSlug from pathname if useParams fails (e.g. due to wrapper issues)
    const ownerSlugMatch = currentPathname?.match(/^\/(@[^\/]+)/)
    let ownerSlug = ownerSlugParam
    if (!ownerSlug && ownerSlugMatch && ownerSlugMatch[1]) {
      ownerSlug = ownerSlugMatch[1]
    }

    const params = {
      ...legacyParameters,
      projectId,
      environmentId,
      teamId,
      networkId,
      ownerSlug,
    }

    // Ensure ownerSlug is removed if not present in the URL (fix for stale params on /projects)
    if (params.ownerSlug && !ownerSlug) {
      const { ownerSlug: _, ...rest } = params
      return rest
    }

    return params
  }

  return {
    resourceType,
  }
}

/*
 * Handles navigation for legacy routes using Reach Router and new Next.js
 * App Router using useRouter from 'next/navigation'.
 * This function checks if the legacy route is being used and returns the
 * appropriate navigation function.
 */
function handleLegacyRouteNavigation(usingLegacyRoute = true) {
  if (!usingLegacyRoute) {
    const { navigate } = useLocation()

    return navigate
  }

  const appRouterNavigation = useRouter().push

  return appRouterNavigation
}

function ResourcesSummary(props: ResourcesSummaryProps) {
  const { resourceType: resourceTypeProp } = props
  const navigate = handleLegacyRouteNavigation()
  const {
    resourceType: resourceTypeParam,
    projectId,
    environmentId,
    teamId,
    networkId,
    ownerSlug,
  } = handleLegacyResourceType(props)
  const { user } = useUser()

  const effectiveResourceType = resourceTypeProp ?? resourceTypeParam

  const isArchivedEnvironmentsRoute = location.pathname.includes(
    '/environments/archived'
  )
  const isProfileRoute = location.pathname.startsWith('/profile')
  const isProfileTeamInvitationsListRoute =
    isProfileRoute && resourceTypeParam === 'invitations'
  const resourceType = isProfileTeamInvitationsListRoute
    ? 'user-team-invitations'
    : isArchivedEnvironmentsRoute
      ? 'environments'
      : effectiveResourceType

  const isTeamSubresource =
    isDefined(resourceType) && TEAMS_SUBRESOURCES.includes(resourceType)

  const { pagination, currentPage, setPageCount } = usePagination()

  const resources = useResourceList({
    projectId: int(projectId),
    environmentId: int(environmentId),
    teamId: int(teamId),
    networkId: int(networkId),
    ownerSlug: ownerSlug?.replace(/^@/, '') ?? '',
    resourceType: resourceType ?? '',
    page: currentPage,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
    isArchived: isArchivedEnvironmentsRoute,
  })
  const { data: isProjectOwner, isLoading: isLoadingIsProjectOwner } =
    useIsProjectOwner(int(projectId))
  const { triggerNotification } = useNotifications()
  const {
    isMutating: isMutatingTeamInvitation,
    accept,
    reject,
  } = useTeamInvitation()
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)
  const { data: staticResourceTypeData } = useStaticResourceType(resourceType)

  /**
   * List with all supported resource type operations
   *
   * Allows deploy to be shown in ACTIONS dropdown in resource list pages
   */
  const supportedOperations =
    staticResourceTypeData?.supported_operations.filter(
      ({ operation }) =>
        !IGNORED_OPERATIONS_ACTIONS_MENU.includes(operation) ||
        operation === 'deploy'
    ) ?? []

  const resourceOperations = supportedOperations.map(
    ({ operation, operation_human_readable: label }) => ({
      label,
      name: operation?.replaceAll('_', '-') ?? '',
    })
  )

  const handleAcceptInvitation = (invitationId: string, projectId: string) => {
    if (isMutatingTeamInvitation) return

    accept(
      invitationId,
      () => {
        triggerNotification({
          resourceType: 'user-team-invitation',
          operation: 'accept',
        })
        navigate(
          joinPaths([
            '/',
            'projects',
            projectId as ':projectId',
            'environments',
          ])
        )
      },
      (error) => {
        if (error.errors) {
          const parsedError = parseApiError(error)
          setFormError(parsedError.formError.apiMessage)
        } else {
          setFormError(String(error))
        }
      }
    )
  }

  /**
   * Invalidates the resource list cache, refetches the data and optimistically update the list
   * after an invitation is rejected
   *
   * This way we can show the expected updated invitations list
   * while waiting for the server updated response
   */
  const revalidateInvitationsList = useCallback(
    (invitationId: string) =>
      resources['user-team-invitations'].mutate({
        data: resources['user-team-invitations'].data.filter(
          ({ id }) => id !== invitationId
        ),
        pageCount: resources['user-team-invitations'].pageCount,
        status: 200,
      }),
    [
      resources,
    ]
  )

  const handleRejectInvitation = (invitationId?: string) => {
    if (isMutatingTeamInvitation) return

    reject(
      invitationId,
      () => {
        triggerNotification({
          resourceType: 'user-team-invitation',
          operation: 'reject',
        })
        revalidateInvitationsList(invitationId!)
      },
      (error) => {
        if (error.errors) {
          const parsedError = parseApiError(error)
          setFormError(parsedError.formError.apiMessage)
        } else {
          setFormError(String(error))
        }
      }
    )
  }

  /**
   * Combines the base resource schema with additional summary columns if available
   * Base schema comes from RESOURCE_SCHEMAS[resourceType]
   * Additional columns are derived from resource_summary data if present
   */
  const resourceTableSchema = useMemo(() => {
    if (
      !isDefined(resourceType) ||
      !isObjectKeyValidator(resources)(resourceType)
    ) {
      return []
    }

    const { data: resourceData } = resources[resourceType]
    const isEnvironmentsView = resourceType === 'environments'
    /**
     * Disable summary columns on environments view
     *
     * Otherwise, all the environment modules would be included
     * in the summary table, making it too crowded
     */
    const shouldIncludeSummaryColumns = !isEnvironmentsView

    const firstResource = resourceData[0]
    const hasSummaryData =
      isDefined(firstResource) && 'resource_summary' in firstResource

    if (hasSummaryData && shouldIncludeSummaryColumns) {
      const additionalSummaryColumns =
        firstResource.resource_summary?.map(
          ({ resource_type_plural, resource_type_human_readable_plural }) => ({
            alignColumn: 'right' as const,
            name: resource_type_plural,
            header: resource_type_human_readable_plural,
            tooltip: `
              Number of ${resource_type_human_readable_plural}.
              Click to view all ${resource_type_human_readable_plural}.
            `,
          })
        ) ?? []

      return [
        ...RESOURCE_SCHEMAS[resourceType],
        ...additionalSummaryColumns,
      ]
    }

    return RESOURCE_SCHEMAS[resourceType]
  }, [
    resources,
    resourceType,
  ])

  if (
    !isDefined(resourceType) ||
    !isObjectKeyValidator(resources)(resourceType)
  ) {
    return <NotFound />
  }

  if (
    !isLoadingIsProjectOwner &&
    OWNER_EXCLUSIVE_RESOURCES.includes(
      resourceType as (typeof OWNER_EXCLUSIVE_RESOURCES)[number]
    ) &&
    !isProjectOwner
  )
    return (
      <Redirect
        to=".."
        alert={{
          type: 'error',
          message: 'Project ownership required to access this page',
        }}
      />
    )

  const {
    data,
    pageCount,
    isLoading: isLoadingResource,
  } = resources[resourceType]
  const isLoading = USER_EXCLUSIVE_RESOURCES.includes(
    resourceType as (typeof USER_EXCLUSIVE_RESOURCES)[number]
  )
    ? isLoadingResource
    : isLoadingIsProjectOwner || isLoadingResource

  const navigateCallback: NavigateCallbackProps = (action, rowData) => {
    if (action === 'accept') {
      if (!isDefined(rowData.id) && !isDefined(rowData.projectId)) return

      handleAcceptInvitation(String(rowData.id), String(rowData.projectId))
      return
    }

    if (action === 'reject') {
      if (!isDefined(rowData.id) && !isDefined(rowData.projectId)) return

      handleRejectInvitation(String(rowData.id))
      return
    }

    const projectDetailsPath = joinPaths([
      '/',
      'projects',
      String(projectId) as ':projectId',
    ])

    const resourceSummaryPath = isTeamSubresource
      ? joinPaths([
          projectDetailsPath,
          'teams',
          String(teamId) as ':teamId',
          resourceType,
        ])
      : joinPaths([
          projectDetailsPath,
          'environments',
          String(environmentId) as ':environmentId',
          resourceType,
        ])

    const actionPathMapper = {
      deploy: joinPaths([
        resourceSummaryPath,
        String(rowData.id) as ':resourceId',
        'deploy',
      ]),
      remove: joinPaths([
        resourceSummaryPath,
        String(rowData.id) as ':resourceId',
        'remove',
      ]),
    } as const satisfies {
      [key in typeof action]?: string
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return

    navigate(actionPathMapper[action], {
      state: {
        [formatResourceTypePluralToSingular(resourceType)]: JSON.stringify(
          tableData.find(({ id }) => rowData.id === id)
        ),
      },
    })
  }

  /**
   * Fixes navigation from the slugged project summary route (`/@ownerSlug/projects`).
   *
   * When accessing the summary under a slugged path, internal navigation links
   * (e.g., to `/projects/:projectId` or `/projects/:projectId/environments`)
   * were incorrectly preserving the slug prefix, resulting in invalid routes
   * like `/@ownerSlug/projects/:projectId`, which don’t have a matching route.
   *
   * This adjustment ensures that navigation from the slugged summary route
   * always redirects to the correct base path under `/projects`, which is
   * where the project details and nested routes are defined.
   */
  const normalizedPath = removeOwnerSlugFromPath(location.pathname)

  const tableData = data.map((fields) => {
    const detailsPageUrl = isArchivedEnvironmentsRoute
      ? joinPaths([
          '/',
          'projects',
          String(projectId) as ':projectId',
          'environments',
          String(getResourceId(fields)) as ':resourceId',
        ])
      : joinPaths([
          normalizedPath as `/projects/:projectId/environments/:environmentId/:resourceType`,
          String(getResourceId(fields)) as ':resourceId',
        ])

    const name = ResourceName({
      resourceType,
      name: getResourceName(fields),
      detailsPageUrl,
    })

    const summaryFields =
      'resource_summary' in fields
        ? fields.resource_summary?.reduce(
            (summaryFields, { resource_type_plural, summary }) => ({
              ...summaryFields,
              [resource_type_plural]: (
                <DetailsContent
                  isResourceUrl
                  url={joinPaths([
                    normalizedPath as '/',
                    String(getResourceId(fields)) as ':resourceId',
                    // Added this condition because the old "team-memberships" page was replaced.
                    // In the environment summary, teams links should now point to the new "#teams" tab
                    // in environments instead of the removed route.
                    (resource_type_plural === 'team-memberships'
                      ? '#teams'
                      : (resource_type_plural as ':resourceTypePlural')) as any,
                  ])}
                  value={summary.count}
                />
              ),
            }),
            {} as Record<string, React.ReactNode>
          )
        : undefined

    return {
      ...fields,
      ...summaryFields,
      id: getResourceId(fields),
      projectId: getResourceProjectId(fields),
      name,
      hostname: name,
      stack: ResourceStack(fields),
      current_version: ResourceCurrentVersion(fields),
      repository: ResourceRepository(fields),
      provider_name_human_readable: ResourceProvider(fields),
      credential: ResourceCredential(fields),
      command: ResourceCommand(fields),
      server_region: ResourceServerRegion(fields),
      network_region: ResourceNetworkRegion(fields),
      network_rule_port: ResourceNetworkRulePort(fields),
      cidr_block: ResourceCidrBlock(fields),
      ip_address: ResourceIpAddress(fields),
      protocol: ResourceProtocol(fields),
      status: ResourceStatus(fields),
      last_action_status: ResourceLastActionStatus(fields),
      active: ResourceStatus(fields),
      ssl_certificate: ResourceSslCertificate(fields),
      email: 'email' in fields ? fields.email : undefined,
      // TODO: enable this after pipeline support is added
      // operation_type: 'operation_human_readable' in fields ? fields.operation_human_readable : undefined,
      team_invitation_status: ResourceTeamInvitationStatus(fields),
      type: EnvironmentTypeHumanReadable(fields),
      created_by_user: ResourceCreatedByUser(fields),
      direction: ResourceDirection(fields),
      project_name: 'project' in fields ? fields.project?.name : undefined,
      team_name: getResourceTeam(fields),
      role: 'role' in fields ? fields.role?.name : undefined,
      frequency: ResourceFrequency(fields),
      virtual_hosts: ResourceVirtualHosts(fields),
      created_at: formatDateTime(fields.created_at),
      updated_at: formatDateTime(fields.updated_at),
      expires_at:
        'expires_at' in fields ? formatDateTime(fields.expires_at) : undefined,
    }
  })
  // This check prevents unauthorized access when navigating via slugged routes.
  // If the projects request has finished loading (`!isLoading`), the table
  // contains no data (`tableData.length === 0`), the URL contains an owner slug,
  // and that slug does NOT match the currently logged-in user (`ownerSlug !== user?.url_slug`),
  // it means the user is trying to access another user's projects.
  //
  // In this case, we render the `NotFound` banner instead of showing an empty list.
  if (
    !isLoading &&
    tableData.length === 0 &&
    ownerSlug &&
    ownerSlug !== `@${user?.url_slug}`
  ) {
    return <NotFound />
  }

  if (
    !isLoading &&
    tableData.length === 0 &&
    // Show empty table on profile/invitations page
    resourceType !== 'user-team-invitations'
  ) {
    const resourceHumanReadable = isTeamSubresource
      ? label.member.toLowerCase()
      : formatResourceTypePluralToHumanReadable(resourceType).toLowerCase()
    const resourceHumanReadablePlural = isTeamSubresource
      ? label.members.toLowerCase()
      : resourceTypePluralToHumanReadablePlural[resourceType].toLowerCase()

    const addButtonText = isTeamSubresource
      ? 'invite member'
      : `add ${resourceHumanReadable}`
    const userActionText = isTeamSubresource ? 'Invite' : 'Create'

    return (
      <EmptyPage
        icon={resourceTypeToIcon[formatTextToSingular(resourceType)]}
        title={`${userActionText} your first ${resourceHumanReadable} on Devopness`}
        subtitle={`Add ${resourceHumanReadablePlural} to ${resourceTypePluralToDescription[resourceType]}`}
        description={`
          To ${userActionText.toLowerCase()} your first ${resourceHumanReadable},
          click \`${addButtonText.toUpperCase()}\`.
        `}
        buttonProps={{
          label: addButtonText,
          url: joinPaths(
            isTeamSubresource
              ? [
                  normalizedPath as `/projects/:projectId/teams/:teamId/:resourceType`,
                  '../',
                  'invitations',
                  'add',
                ]
              : [
                  normalizedPath as `/`,
                  'add',
                ]
          ),
        }}
      />
    )
  }

  return (
    <>
      {formError && (
        <Alert
          type="error"
          alertDescription={formError}
        />
      )}
      <ResourceSummaryTable
        data={tableData}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        navigateCallback={navigateCallback}
        emptyTableImage={DEFAULT_EMPTY_TABLE_IMAGE}
        emptyTableMessage={
          resourceType === 'user-team-invitations'
            ? `No ${label.userTeamInvitations} found`
            : undefined
        }
        disabledDeployTooltipMessage={textDefinitions.deploy.button.disabledTooltip(
          resourceTypePluralToHumanReadablePlural[resourceType]
        )}
        schema={resourceTableSchema}
        navigateUrl={(operation, { id }) =>
          joinPaths([
            location.pathname as '/',
            String(id) as ':resourceId',
            operation as '/',
          ])
        }
        actions={{
          actions:
            resourceOperations.length > 0 ? resourceOperations : undefined,
          accept: resourceType === 'user-team-invitations' ? true : undefined,
          reject: resourceType === 'user-team-invitations' ? true : undefined,
          remove: [
            'team-memberships',
            'invitations',
          ].includes(resourceType)
            ? true
            : undefined,
        }}
      />
    </>
  )
}

export { ResourcesSummary }
