import React, { useMemo } from 'react'
import { useStaticResourceType } from '@hooks/static'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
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
import usePagination from 'src/hooks/usePagination'
import { useResourceList } from 'src/hooks/useResourceList'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import { useUser } from 'src/services/hooks/user/user'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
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
  ResourceOrganization,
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
  | 'urlSlug'
>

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
  /** Optional page size for the resource list (e.g. to force pagination in tests). */
  perPage?: number
  useDynamicColor?: boolean
}

/*
 * Handles resource type extraction for legacy routes using Reach Router and
 * new Next.js App Router.
 * This function checks if the current route is a profile team invitations route
 * and extracts the resource type accordingly.
 */
function useLegacyResourceType(
  props: ResourcesSummaryProps
): Partial<ResourcesSummaryPageParams> {
  const { resourceType } = props
  const currentPathname = useLocation().pathname
  const legacyParameters = useParams({
    strict: false,
  }) as ResourcesSummaryPageParams

  const isProfileRoute = !!currentPathname?.startsWith('/profile')
  const isProfileTeamInvitationsRoute =
    isProfileRoute && resourceType === 'user-team-invitations'

  if (!isProfileTeamInvitationsRoute) {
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
      : legacyParameters.urlSlug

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

function ResourcesSummary(props: ResourcesSummaryProps) {
  const { resourceType: resourceTypeProp } = props
  const navigate = useNavigate()
  const {
    resourceType: resourceTypeParam,
    projectId,
    environmentId,
    teamId,
    networkId,
    urlSlug,
  } = useLegacyResourceType(props)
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
    ownerSlug: urlSlug?.replace(/^@/, '') ?? '',
    resourceType: resourceType ?? '',
    page: currentPage,
    perPage: props.perPage,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
    isArchived: isArchivedEnvironmentsRoute,
  })
  const { triggerNotification } = useNotifications()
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

  const handleAcceptInvitation = (
    invitationId: string,
    rowData: Record<string, unknown>
  ) => {
    const projectName =
      rowData.project && typeof rowData.project === 'object'
        ? (rowData.project as { name?: string }).name
        : undefined
    const teamName =
      rowData.team && typeof rowData.team === 'object'
        ? (rowData.team as { name?: string }).name
        : undefined

    const searchParams = new URLSearchParams()
    if (projectName) searchParams.set('project', projectName)
    if (teamName) searchParams.set('team', teamName)

    navigate({
      to: `/team-invitations/${invitationId}/accept`,
      search: Object.fromEntries(searchParams),
    })
  }

  const handleRejectInvitation = (
    invitationId: string,
    rowData: Record<string, unknown>
  ) => {
    const teamName =
      rowData.team && typeof rowData.team === 'object'
        ? (rowData.team as { name?: string }).name
        : undefined
    const projectName =
      rowData.project && typeof rowData.project === 'object'
        ? (rowData.project as { name?: string }).name
        : undefined

    const searchParams = new URLSearchParams()
    if (teamName) searchParams.set('team', teamName)
    if (projectName) searchParams.set('project', projectName)

    navigate({
      to: `/team-invitations/${invitationId}/reject`,
      search: Object.fromEntries(searchParams),
    })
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

  const {
    data,
    pageCount,
    isLoading: isLoadingResource,
  } = resources[resourceType]
  const isLoading = isLoadingResource

  const navigateCallback: NavigateCallbackProps = (action, rowData) => {
    if (action === 'accept') {
      if (!isDefined(rowData.id)) return

      handleAcceptInvitation(String(rowData.id), rowData)
      return
    }

    if (action === 'reject') {
      if (!isDefined(rowData.id)) return

      handleRejectInvitation(String(rowData.id), rowData)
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

    navigate({
      // TODO: Uses 'href' instead of 'to', because the route '/environments'
      // is not migrated to Tanstack Router. After migration, update to 'to' parameter.
      href: actionPathMapper[action],
      state: {
        [formatResourceTypePluralToSingular(resourceType)]: JSON.stringify(
          tableData.find(({ id }) => rowData.id === id)
        ),
      },
    })
  }

  const tableData = data.map((fields) => {
    const resourceId = getResourceId(fields)
    const detailsPageUrl = isArchivedEnvironmentsRoute
      ? joinPaths([
          '/',
          'projects',
          String(projectId) as ':projectId',
          'environments',
          String(resourceId) as ':resourceId',
        ])
      : resourceType === 'organizations' && 'url_slug' in fields
        ? joinPaths([
            '/',
            `@${(fields as any).url_slug}` as ':urlSlug',
          ])
        : resourceType === 'projects' && urlSlug
          ? joinPaths([
              '/',
              'projects',
              String(resourceId) as ':projectId',
            ])
          : joinPaths([
              location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType`,
              String(resourceId) as ':resourceId',
            ])

    const name = ResourceName({
      resourceType,
      name: getResourceName(fields),
      detailsPageUrl,
      useDynamicColor: props.useDynamicColor,
    })

    const summaryFields =
      'resource_summary' in fields
        ? fields.resource_summary?.reduce(
            (summaryFields, { resource_type_plural, summary }) => {
              // When viewing projects from a workspace (e.g., /@workspace-slug/projects/),
              // resource summary links should point to /projects/{projectId}/{resourceType}
              // not /@workspace-slug/projects/{projectId}/{resourceType}
              const isWorkspaceProjectsRoute =
                urlSlug && resourceType === 'projects'
              const summaryBasePath = isWorkspaceProjectsRoute
                ? joinPaths([
                    '/',
                    'projects',
                    String(getResourceId(fields)) as ':projectId',
                  ])
                : joinPaths([
                    location.pathname as '/',
                    String(getResourceId(fields)) as ':resourceId',
                  ])

              return {
                ...summaryFields,
                [resource_type_plural]: (
                  <DetailsContent
                    isResourceUrl
                    url={joinPaths([
                      summaryBasePath,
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
              }
            },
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
      organization: ResourceOrganization(fields),
      direction: ResourceDirection(fields),
      project_name: 'project' in fields ? fields.project?.name : undefined,
      organization_name:
        'organization' in fields ? fields.organization?.name : undefined,
      team_name: getResourceTeam(fields),
      role: 'role' in fields ? fields.role?.name : undefined,
      pattern: ResourceFrequency(fields),
      frequency: ResourceFrequency(fields),
      virtual_hosts: ResourceVirtualHosts(fields),
      created_at: formatDateTime(fields.created_at),
      updated_at: formatDateTime(fields.updated_at),
      expires_at:
        'expires_at' in fields ? formatDateTime(fields.expires_at) : undefined,
    }
  })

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
                  location.pathname as `/projects/:projectId/teams/:teamId/:resourceType`,
                  '../',
                  'invitations',
                  'add',
                ]
              : [
                  location.pathname as `/`,
                  'add',
                ]
          ),
        }}
      />
    )
  }

  return (
    <>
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
