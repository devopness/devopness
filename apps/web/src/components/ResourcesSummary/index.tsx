import React, { useMemo } from 'react'
import {
  getResourceCardAvatar,
  ResourceDataCardList,
  ViewDetailsContent,
} from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useMediaQuery } from '@mui/material'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { DynamicActionButtons } from 'src/components/Resources/ResourceDataCard/DynamicActionButtons'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type {
  NavigateCallbackProps,
  ResourceSummaryTableProps,
} from 'src/components/ResourceSummaryTable/types'
import { IGNORED_OPERATIONS_ACTIONS_MENU } from 'src/constants/action'
import {
  DevopnessResourceTypePlural,
  formatResourceTypePluralToHumanReadable,
  formatResourceTypePluralToSingular,
  resourceTypeHumanReadable as label,
  ResourceTypePlural,
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { formatTextToSingular } from 'src/helpers/format'
import usePagination from 'src/hooks/usePagination'
import { useResourceList } from 'src/hooks/useResourceList'
import { BannerNotFoundContent as NotFound } from 'src/routing/templates/BannerNotFound'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { textDefinitions } from 'src/utils/textDefinitions'
import { formatDateTime } from 'src/utils/timeFormatters'
import { toSearchParams } from 'src/utils/toSearchParams'
import { isDefined, isObjectKeyValidator } from 'src/utils/typeGuards'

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

const TEAMS_SUBRESOURCES = ['invitations', 'members']

interface DynamicResourceEmptyPageProps {
  /**
   * The plural identifier of the resource type.
   * Used as the base for deriving singular form, labels, icons, and descriptions.
   *
   * Example: "applications", "servers", "virtual-hosts", etc.
   */
  resourceType: ResourceTypePlural | DevopnessResourceTypePlural
  /**
   * Custom human-readable name for the resource (plural form).
   * Overrides the default derived value from `resourceType`.
   *
   * Example: "Virtual Host" instead of auto-generated value.
   */
  customResourceHumanReadable?: string
  /**
   * Custom human-readable name for the resource (plural form).
   * Overrides the default derived plural label.
   *
   * Example: "Virtual Hosts" instead of auto-generated value.
   */
  customResourceHumanReadablePlural?: string
  /**
   * Custom label for the "add resource" button.
   * If not provided, defaults to: `add ${resourceHumanReadable}`.
   *
   * Example: "Create Virtual Host"
   */
  customAddButtonText?: string
  /**
   * Custom action verb used across the UI (title, description, etc.).
   * Defaults to "Create".
   *
   * Example: "Invite Member", "Deploy"
   */
  customUserActionText?: string
  /**
   * Custom URL for the "add resource" page.
   * If not provided, defaults to `${pathname}/add`.
   *
   * Example: "/project/123/servers/add"
   */
  customAddPageUrl?: string
  disabled?: boolean
  disabledTooltip?: string
}

// Added an optional `resourceType` prop to pass the value directly to ResourcesSummary.
// This allows the project summary route to use an absolute path instead of the generic
// `:resourceType` param, which was causing routing conflicts in the Router.
// For example, `/profile` was being incorrectly matched by the generic `:resourceType` route,
// preventing the correct page from rendering.
type ResourcesSummaryProps = Partial<ResourceSummaryTableProps> & {
  /**
   * Used to override the resource type from the URL param
   */
  resourceType?: ResourceTypePlural | DevopnessResourceTypePlural
  projectId?: number | string
  environmentId?: number | string
  teamId?: number | string
  networkId?: number | string
  ownerSlug?: string
  /** Optional page size for the resource list (e.g. to force pagination in tests). */
  perPage?: number
  useDynamicColor?: boolean

  /** Pagination state and controls for the resource list. */
  pagination?: any
  /** Props to pass to the empty page component. */
  emptyPageProps?: Omit<DynamicResourceEmptyPageProps, 'resourceType'>
  /** Callback for the "add resource" action. */
  onAdd?: () => void
  /** Callback for the "link resource" action. */
  onLink?: () => void
  /** Type of the primary action to be displayed in the header. */
  primaryActionType?: string
  compact?: boolean
}

/*
 * Route wrappers in `src/routing/templates/PrivatePage.tsx` still use this to
 * map route params to a resource type.
 * TODO: remove after those wrappers are deleted.
 * This function checks if the current route is a profile team invitations route
 * and extracts the resource type accordingly.
 */
function useRouteResourceType(
  props: ResourcesSummaryProps
): Partial<ResourcesSummaryPageParams> {
  const { resourceType } = props
  const currentPathname = useLocation().pathname
  const routeParameters = useParams({
    strict: false,
  }) as ResourcesSummaryPageParams

  const isProfileRoute = !!currentPathname?.startsWith('/profile')
  const isProfileTeamInvitationsRoute =
    isProfileRoute && resourceType === 'user-team-invitations'

  if (!isProfileTeamInvitationsRoute) {
    // Use props if available, otherwise fall back to route params
    const projectId = props.projectId
      ? String(props.projectId)
      : routeParameters.projectId
    const environmentId = props.environmentId
      ? String(props.environmentId)
      : routeParameters.environmentId
    const teamId = props.teamId ? String(props.teamId) : routeParameters.teamId
    const networkId = props.networkId
      ? String(props.networkId)
      : routeParameters.networkId
    const ownerSlugParam = props.ownerSlug
      ? String(props.ownerSlug)
      : routeParameters.urlSlug

    // Fallback: Extract ownerSlug from pathname if useParams fails (e.g. due to wrapper issues)
    const ownerSlugMatch = currentPathname?.match(/^\/(@[^/]+)/)
    let ownerSlug = ownerSlugParam

    if (!ownerSlug && ownerSlugMatch && ownerSlugMatch[1]) {
      ownerSlug = ownerSlugMatch[1]
    }

    const params = {
      ...routeParameters,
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

/**
 * TODO: Remove this function and all pages migrated to the ResourcesSummary component.
 * Handles custom empty page props for team subresources.
 * @param resourceType - The type of the resource.
 * @param pathname - The current pathname.
 * @returns An object containing custom empty page props.
 */
const handleTeamsResourcesCustomEmptyPageProps = (
  resourceType: ResourceTypePlural | DevopnessResourceTypePlural,
  pathname: string
): Omit<DynamicResourceEmptyPageProps, 'resourceType'> => {
  const isTeamSubresource =
    isDefined(resourceType) && TEAMS_SUBRESOURCES.includes(resourceType)

  if (!isTeamSubresource) {
    return {}
  }

  const customResourceHumanReadable = label.member.toLowerCase()
  const customResourceHumanReadablePlural = label.members.toLowerCase()
  const customAddButtonText = 'invite member'
  const customUserActionText = 'Invite'
  const customAddPageUrl = joinPaths([
    pathname as `/projects/:projectId/teams/:teamId/:resourceType`,
    '../',
    'invitations',
    'add',
  ])

  return {
    customResourceHumanReadable,
    customResourceHumanReadablePlural,
    customUserActionText,
    customAddButtonText,
    customAddPageUrl,
  }
}

/**
 * Renders an empty state page for a dynamic resource type.
 *
 * This component generates contextual UI content (title, subtitle, description,
 * and CTA button) based on the provided `resourceType` and optional overrides.
 */
function DynamicResourceEmptyPage({
  resourceType,
  customResourceHumanReadable,
  customResourceHumanReadablePlural,
  customAddButtonText,
  customUserActionText,
  customAddPageUrl,
  disabled,
  disabledTooltip,
}: DynamicResourceEmptyPageProps) {
  const { pathname } = useLocation()
  const isResourceDefined = isDefined(resourceType)

  const resourceHumanReadable =
    customResourceHumanReadable ??
    (isResourceDefined
      ? formatResourceTypePluralToHumanReadable(
          resourceType as any
        ).toLowerCase()
      : '')

  const resourceHumanReadablePlural =
    customResourceHumanReadablePlural ??
    ((isResourceDefined &&
      (resourceTypePluralToHumanReadablePlural as any)[
        resourceType
      ]?.toLowerCase()) ||
      '')

  const addButtonText = customAddButtonText ?? `add ${resourceHumanReadable}`
  const userActionText = customUserActionText ?? 'Create'

  return (
    <EmptyPage
      icon={
        isResourceDefined
          ? (resourceTypeToIcon as any)[formatTextToSingular(resourceType)]
          : undefined
      }
      title={`${userActionText} your first ${resourceHumanReadable} on Devopness`}
      subtitle={
        isResourceDefined
          ? `Add ${resourceHumanReadablePlural} to ${(resourceTypePluralToDescription as any)[resourceType]}`
          : ''
      }
      description={`
        To ${userActionText.toLowerCase()} your first ${resourceHumanReadable},
        click \`${addButtonText.toUpperCase()}\`.
      `}
      buttonProps={{
        label: addButtonText,
        url: customAddPageUrl ?? joinPaths([pathname as `/`, 'add']),
        disabled,
        disabledTooltip,
      }}
    />
  )
}

/**
 * Renders resource summaries by reading route params and fetching the data
 * itself.
 *
 * Intent: keep resource summary pages working when callers do not pass
 * `data` and `schema`.
 * Motivation: those pages still need route params and local fetching.
 * Decision: use route params and local fetching as the fallback path.
 * Way out: remove this component once every caller passes `data` and `schema`.
 */
function DataFetchingResourcesSummary(props: ResourcesSummaryProps) {
  const { resourceType: resourceTypeProp } = props
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const {
    resourceType: resourceTypeParam,
    projectId,
    environmentId,
    teamId,
    networkId,
    urlSlug,
  } = useRouteResourceType(props)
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

    navigate({
      to: `/team-invitations/${invitationId}/accept`,
      search: toSearchParams({ project: projectName, team: teamName }),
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

    navigate({
      to: `/team-invitations/${invitationId}/reject`,
      search: toSearchParams({ team: teamName, project: projectName }),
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

    const omitOrganizationColumn =
      resourceType === 'projects' && isDefined(urlSlug)

    const filterSchema = (
      schema: (typeof RESOURCE_SCHEMAS)[typeof resourceType]
    ) =>
      omitOrganizationColumn
        ? schema.filter((column) => column.name !== 'organization')
        : schema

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
            label: resource_type_human_readable_plural,
            tooltip: `
              Number of ${resource_type_human_readable_plural}.
              Click to view all ${resource_type_human_readable_plural}.
            `,
          })
        ) ?? []

      return [
        ...filterSchema(RESOURCE_SCHEMAS[resourceType]),
        ...additionalSummaryColumns,
      ]
    }

    return filterSchema(RESOURCE_SCHEMAS[resourceType])
  }, [resources, resourceType, urlSlug])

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
        ? joinPaths(['/', `@${(fields as any).url_slug}` as ':urlSlug'])
        : resourceType === 'projects' && urlSlug
          ? joinPaths(['/', 'projects', String(resourceId) as ':projectId'])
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
              const isOrganizationRoute = resourceType === 'organizations'
              const summaryBasePath = isOrganizationRoute
                ? detailsPageUrl
                : isWorkspaceProjectsRoute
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
                  <ViewDetailsContent
                    navigationComponent={NavigationLink}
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
    const customTeamsResourcesEmptyPageProps = {
      ...props.emptyPageProps,
      ...handleTeamsResourcesCustomEmptyPageProps(resourceType, pathname),
    }

    return (
      <DynamicResourceEmptyPage
        resourceType={resourceType}
        {...customTeamsResourcesEmptyPageProps}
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
          remove: ['team-memberships', 'invitations'].includes(resourceType)
            ? true
            : undefined,
        }}
      />
    </>
  )
}

/**
 * Main Resource Summary component that supports two modes:
 * 1. Props-driven: Receives pre-transformed data and handles responsive rendering.
 * 2. Route-driven data fetch: Reads params and fetches data itself.
 */
function ResourcesSummary(props: ResourcesSummaryProps) {
  const {
    resourceType: resourceTypeProp,
    data,
    schema,
    onAdd,
    onLink,
    primaryActionType,
    compact,
    emptyPageProps,
    isLoading = false,
    pagination,
    pageCount = 0,
    navigateCallback = () => {},
  } = props
  const { resourceType: resourceTypeParam } = useRouteResourceType(props)
  const resourceType = (resourceTypeProp ?? resourceTypeParam) as
    | ResourceTypePlural
    | DevopnessResourceTypePlural
  const isMobile = useMediaQuery('(max-width:768px)')
  const { pathname } = useLocation()

  if (!data || !schema) {
    return <DataFetchingResourcesSummary {...props} />
  }

  if (!isLoading && !data?.length) {
    /**
     * TODO: remove this after we drop the route-driven fallback and pass
     * emptyPageProps from the function parameters directly to
     * DynamicResourceEmptyPage component
     */
    const customTeamsResourcesEmptyPageProps = {
      ...emptyPageProps,
      ...handleTeamsResourcesCustomEmptyPageProps(resourceType, pathname),
    }

    return (
      <DynamicResourceEmptyPage
        resourceType={resourceType}
        {...customTeamsResourcesEmptyPageProps}
      />
    )
  }

  if (isMobile) {
    const dataCards = data.map((row) => {
      const { namePlain, cardHeaderLabel, detailsPageUrl } = row
      const title: string = namePlain || row[schema[0].name]
      const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(title)
      const items = schema.slice(1).map((col) => {
        return {
          label: col.label,
          value: row[col.name],
        }
      })

      return {
        itemKey: row.id ?? detailsPageUrl ?? title,
        headerLabel: cardHeaderLabel,
        title,
        prefixNode,
        prefixBackgroundColor,
        items,
        viewDetailsHref: detailsPageUrl,
        actions:
          row.actions ||
          (props.actions && (
            <DynamicActionButtons
              actions={props.actions}
              navigateCallback={navigateCallback}
              row={row}
              pathname={pathname}
            />
          )),
      }
    })

    return (
      <ResourceDataCardList
        cards={dataCards}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        paddingTop={compact ? '8px' : '40px'}
        onAdd={onAdd}
        onLink={onLink}
        primaryActionType={primaryActionType}
        resourceTypeHumanReadable={props.resourceTypeHumanReadable}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={data}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={schema}
      navigateCallback={navigateCallback}
      navigateUrl={
        props.navigateUrl ||
        ((operation, row) =>
          joinPaths([
            pathname as '/',
            String(row.id) as ':resourceId',
            operation as '/',
          ]))
      }
      emptyTableImage={props.emptyTableImage || DEFAULT_EMPTY_TABLE_IMAGE}
      emptyTableMessage={props.emptyTableMessage}
      disabledDeployTooltipMessage={props.disabledDeployTooltipMessage}
      actions={props.actions}
      resourceTypeHumanReadable={props.resourceTypeHumanReadable}
      tableProps={
        compact
          ? {
              ...props.tableProps,
              smallContainer: true,
              padding: '0 0 4px',
            }
          : undefined
      }
    />
  )
}

export { ResourcesSummary }
