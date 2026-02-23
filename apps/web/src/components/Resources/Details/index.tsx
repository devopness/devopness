import path from 'path'
import React, { useEffect, useMemo } from 'react'
import { ResourceSummaryTable } from '@components/ResourceSummaryTable'
import { ViewDetails } from '@components/ViewDetails'
import Loading from '@components/ViewDetails/Loading'
import { Tabs } from '@devopness/ui-react'
import { useStaticPermissions, useStaticResourceType } from '@hooks/static'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
import { camelCase } from 'lodash'
import {
  EmptyPage,
  resourceTypePluralToDescription,
} from 'src/components/ResourcesSummary/emptyPage'
import {
  ResourceCidrBlock,
  ResourceCommand,
  ResourceCredential,
  ResourceCurrentVersion,
  ResourceDirection,
  ResourceFrequency,
  ResourceIpAddress,
  ResourceName,
  ResourceNetworkRegion,
  ResourceProtocol,
  ResourceProvider,
  ResourceRepository,
  ResourceServerRegion,
  ResourceStack,
  ResourceStatus,
  ResourceSubnetZone,
} from 'src/components/ResourcesSummary/utils'
import { FilesSummaryTable } from 'src/components/ResourceSummary/ConfigurationFiles'
import { PipelinesSummaryTable } from 'src/components/ResourceSummary/Pipelines'
import { VariablesSummaryTable } from 'src/components/ResourceSummary/Variables'
import type {
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  environmentResourceTypePluralOptions,
  formatResourceTypePluralToHumanReadable,
  resourceTypeHumanReadable as label,
  resourceTypePluralToHumanReadablePlural,
  resourceTypePluralToSettingsList,
  resourceTypePluralWithLinkedResourcesHidden,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import {
  getLastResourceTypeFromUrl,
  getResourceIdFromUrl,
} from 'src/helpers/resourceType'
import { getPipelineIdFromParams } from 'src/hooks/breadcrumb'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { parseApiError } from 'src/hooks/useFormError'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import { ChildrenSummaryTable } from 'src/pages/Credentials/ChildrenSummary'
import { PipelineSteps } from 'src/pages/Pipelines/Steps/Summary'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isResourceTypePlural } from 'src/utils/resourceType'
import {
  RESOURCE_FIELDS,
  RESOURCE_SCHEMAS,
} from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { CamelCase } from 'src/utils/type-guards'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

import {
  applicationDeploymentSection as deploymentSection,
  detailsSection,
  resourceDataToDetails,
} from './helpers'
import { TabTableWrapper } from './styled'

const DEFAULT_EMPTY_TABLE_IMAGE = getImageAssetURLFor('applications_module.svg')

type ResourceDetailsProps = Pick<
  RouteParams,
  | 'projectId'
  | 'environmentId'
  | 'parentResourceType'
  | 'parentResourceId'
  | 'resourceType'
  | 'resourceId'
  | 'pipelineId'
  | 'roleId'
  | 'teamId'
  | 'teamMemberId'
>

/**
 * Maps API field names to resource summary table columns with optional header customization.
 *
 * This function takes a resource type (plural form) and returns a mapping object that defines
 * how API field names should be displayed, or not displayed, in the resource summary table.
 *
 * @example
 * // For subnets, maps provision_input to multiple columns:
 * getFieldNameMapper('subnets').provision_input
 * // Returns:
 * [
 *   { name: 'subnet_zone', header: 'zone' },
 *   { name: 'cidr_block', header: 'cidr block / ip range' }
 * ]
 *
 * // For framework field, maps to a stack column:
 * getFieldNameMapper('applications').framework
 * // Returns: [{ name: 'stack' }]
 *
 * // For programming_language field, hides the column:
 * getFieldNameMapper('applications').programming_language
 * // Returns: []
 *
 * @param resourceTypePlural - The plural form of the resource type (e.g., 'subnets', 'applications')
 * @returns A mapping object where each key is a field_name and value is an array of column definitions
 *          Each column definition can include:
 *          - name: The column identifier
 *          - header: Optional custom header text (defaults to name if not provided)
 */
const getFieldNameMapper = (resourceTypePlural: ResourceTypePlural) => ({
  // Hide credential column in tab list
  credential: [],
  engine_version: [],
  framework_human_readable: [],
  programming_language: [],
  programming_language_human_readable: [],
  framework: [
    {
      name: 'stack',
    },
  ],
  source_provider: [],
  last_deployments: [
    {
      name: 'current_version',
    },
  ],
  provider_name: [
    {
      name: 'provider',
    },
  ],
  provider_name_human_readable: [],
  provision_input:
    resourceTypePlural === 'subnets'
      ? [
          {
            name: 'subnet_zone',
            header: 'zone',
          },
          {
            name: 'cidr_block',
            header: 'cidr block / ip range',
          },
        ]
      : [
          {
            name: 'network_region',
            header: 'region',
          },
          {
            name: 'cidr_block',
            header: 'cidr block / ip range',
          },
        ],
  pattern_human_readable: [],
  pattern: [
    {
      name: 'frequency',
    },
  ],
  cidr_block: [
    {
      name: 'cidr_block',
      header: 'cidr block / ip range',
    },
  ],
  active: [
    {
      name: 'active',
      header: 'status',
    },
  ],
})

function LinkedResourceTable({
  linkType,
  parentResourceId,
  parentResourceType: parentResourceTypePlural,
  resourceType,
  showManageButton,
  supportedOperations,
}: Pick<RouteParams, 'parentResourceType' | 'parentResourceId'> & {
  linkType: NonNullable<
    Parameters<typeof useResourceLinksByLinkType>[0]['linkType']
  >
  resourceType: ResourceType
  showManageButton: boolean
  supportedOperations: NonNullable<
    NonNullable<
      ReturnType<typeof useStaticResourceType>['data']
    >['supported_operations'][number]['operation']
  >[]
}) {
  const resourceTypePlural = `${resourceType}s` as ResourceTypePlural
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const { data, pageCount, isLoading } = useResourceLinksByLinkType(
    {
      resourceType: parentResourceTypePlural,
      resourceId: int(parentResourceId),
      linkType: linkType === 'parent' ? 'child' : 'parent',
      page: currentPage,
    },
    {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    }
  )
  const canResourceTypeBeUnlinked = useMemo(
    /**
     * TODO: disable/enable unlink button based on the row content
     *
     * Currently, ResourceSummaryTable only supports disabling
     * the unlink button for all rows at once.
     *
     * This is a workaround to enable/disable the unlink button
     * based on the row content.
     *
     * This works because:
     * 1. All the rows render content for the same resource type;
     * 2. The unlink behavior is defined by resource type, not by resource.
     *
     * This will affect tables that render multiple ResourceLinkRelation
     *
     * The desirable solution would be to have a way to disable the unlink
     * button for each row individually, like `data[0].rowProps.actions.unlink == false`
     *
     * @see {@link src/components/ResourceSummaryTable/index.tsx}
     * @see {SdkModels.ResourceLinkRelation}
     * @see {@link https://devopness.atlassian.net/browse/DVN-17642 | DVN-17642}
     */
    () => data.at(0)?.can_be_unlinked,
    [
      data,
    ]
  )
  const tableData = useMemo(
    () =>
      data
        ?.map((resource) => ({
          resourceType: resource.resource_type as ResourceType,
          ...resource.linked_resource_data,
          ...resource.linked_resource_data.summary_fields?.reduce(
            (schema, { field_name, value }) => ({
              ...schema,
              [field_name]: value,
            }),
            {}
          ),
          linked_resource_data: resource.linked_resource_data,
        }))
        .filter(({ resourceType: type }) => type === resourceType) ?? [],
    [
      data,
      resourceType,
    ]
  )
  const environmentBasePath = location.pathname
    .split('/')
    .slice(0, 5)
    .join('/') as '/projects/:projectId/environments/:environmentId'
  const CHILD_RESOURCE = [
    'subnet',
  ] as const satisfies ResourceType[]
  const navigationRoot = CHILD_RESOURCE.includes(
    resourceType as (typeof CHILD_RESOURCE)[number]
  )
    ? (location.pathname as '/projects/:projectId/environments/:environmentId/networks/:networkId')
    : environmentBasePath
  const manageUrl =
    /**
     * This is a temporary fix, subnets will be moved to a first level environment resource type
     *
     * After that change, remove this hotfix
     */
    resourceTypePlural !== 'subnets'
      ? path.join(
          location.pathname,
          'linked-resources',
          'link',
          resourceTypePlural
        )
      : joinPaths([
          location.pathname as '/projects/:projectId/environments/:environmentId/networks/:networkId',
          'subnets',
          'add',
        ])
  const navigateCallback: Parameters<
    typeof ResourceSummaryTable
  >[0]['navigateCallback'] = (action, rowData) => {
    const deployPath =
      resourceTypePlural === 'servers' && parentResourceTypePlural !== 'subnets'
        ? joinPaths([
            location.pathname as '/projects/:projectId/environments/:environmentId/:resourceType/:resourceId',
            'deploy',
          ])
        : joinPaths([
            environmentBasePath,
            resourceTypePlural,
            String(rowData.id) as ':resourceId',
            'deploy',
          ])
    const actionPathMapper = {
      accept: '#',
      deploy: deployPath,
      unlink: path.join(
        location.pathname,
        'linked-resources',
        resourceTypePlural,
        String(rowData.id),
        'unlink'
      ),
      link: manageUrl,
      add: manageUrl,
    } as const satisfies {
      [action in typeof action]?: string
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return

    const targetPath = actionPathMapper[action]

    // For legacy routes (unlink, link, add, deploy), use window navigation
    // to avoid TanStack Router trying to match these paths
    // TODO: Migrate these routes to TanStack Router and use navigate() instead
    if (
      action === 'unlink' ||
      action === 'link' ||
      action === 'add' ||
      action === 'deploy'
    ) {
      window.location.href = targetPath
      return
    }

    navigate({
      to: targetPath,
      state: {
        [resourceType ?? 'resource']: JSON.stringify(
          tableData.find(({ id }) => rowData.id === id)
        ),
      },
    })
  }

  if (!isDefined(resourceType)) return <></>

  const FIELD_NAME_MAPPER = getFieldNameMapper(resourceTypePlural)

  const tableSchema = [
    {
      name: 'name',
    },
    ...(tableData
      .at(0)
      ?.linked_resource_data.summary_fields?.map(
        ({ field_name, field_name_human_readable }) =>
          isObjectKeyValidator(FIELD_NAME_MAPPER)(field_name)
            ? FIELD_NAME_MAPPER[field_name]
            : [
                {
                  name: field_name,
                  header: field_name_human_readable,
                },
              ]
      )
      .reduce(
        (mappedColumns, column) => [
          ...mappedColumns,
          ...column,
        ],
        []
      ) ??
      RESOURCE_SCHEMAS[resourceTypePlural] ??
      []),
  ]

  if (
    isResourceTypePlural(parentResourceTypePlural) &&
    !isLoading &&
    tableData.length === 0
  ) {
    const resourceTypeHumanReadable =
      formatResourceTypePluralToHumanReadable(resourceTypePlural)
    const resourceTypeHumanReadablePlural =
      resourceTypePluralToHumanReadablePlural[resourceTypePlural]
    const parentTypeHumanReadable = formatResourceTypePluralToHumanReadable(
      parentResourceTypePlural
    )
    const emptyPageProps = {
      icon: resourceTypeToIcon[resourceType],
      title: `No ${resourceTypeHumanReadablePlural} linked to this ${parentTypeHumanReadable} yet`,
    }

    if (parentResourceTypePlural === 'networks' && resourceType === 'subnet') {
      return (
        <EmptyPage
          {...emptyPageProps}
          subtitle={`Add a ${label.subnet} to this ${label.network} so you can ${resourceTypePluralToDescription[resourceTypePlural]}`}
          description={`
            To add a ${label.subnet} to a ${label.network}, click
            \`ADD ${label.subnet.toUpperCase()}\`
          `}
          buttonProps={{
            icon: 'plus',
            label: `add ${label.subnet}`,
            url: joinPaths([
              location.pathname as '/projects/:id/environments/:id/:resourceType/:id',
              'subnets',
              'add',
            ]),
          }}
        />
      )
    }

    if (
      parentResourceTypePlural === 'virtual-hosts' &&
      resourceType === 'application'
    ) {
      return (
        <EmptyPage
          {...emptyPageProps}
          subtitle={`
            Link an ${label.application} to this ${label.virtualHost} to
            serve ${label.application} files when users visits the
            ${label.virtualHost} address
          `}
          description={`
            To link an ${label.application} to a ${label.virtualHost}, click
            \`EDIT ${label.virtualHost.toUpperCase()}\` and go to the
            \`Configuration\` step
          `}
          buttonProps={{
            icon: 'edit',
            label: `edit ${label.virtualHost}`,
            url: joinPaths([
              location.pathname as '/projects/:id/environments/:id/virtual-hosts/:id',
              'edit',
            ]),
          }}
        />
      )
    }

    if (
      parentResourceTypePlural === 'daemons' &&
      resourceType === 'application'
    ) {
      return (
        <EmptyPage
          {...emptyPageProps}
          subtitle={`
            Link an ${label.application} to this ${label.daemon} to
            run a command from the ${label.application} root directory
          `}
          description={`
            To link an ${label.application} to a ${label.daemon}, click
            \`EDIT ${label.daemon.toUpperCase()}\` and go to the
            \`Working Directory\` step
          `}
          buttonProps={{
            icon: 'edit',
            label: `edit ${label.daemon}`,
            url: joinPaths([
              location.pathname as '/projects/:id/environments/:id/daemons/:id',
              'edit',
            ]),
          }}
        />
      )
    }

    if (showManageButton) {
      return (
        <EmptyPage
          {...emptyPageProps}
          subtitle={`Link ${resourceTypeHumanReadablePlural} to this ${parentTypeHumanReadable} so you can ${resourceTypePluralToDescription[resourceTypePlural]}`}
          description={`To link ${resourceTypeHumanReadablePlural} to your ${parentTypeHumanReadable}, click \`LINK ${resourceTypeHumanReadable.toUpperCase()}\``}
          buttonProps={{
            icon: 'link',
            label: `link ${resourceTypeHumanReadable}`,
            url: manageUrl,
          }}
        />
      )
    }

    return (
      <EmptyPage
        {...emptyPageProps}
        description={`To create ${resourceTypeHumanReadablePlural}, click \`ADD ${resourceTypeHumanReadable.toUpperCase()}\``}
        buttonProps={{
          icon: 'plus',
          label: `add ${resourceTypeHumanReadable}`,
          url: joinPaths([
            location.pathname as '/projects/:id/environments/:id/:resourceType/:id',
            '../..',
            resourceTypePlural,
            'add',
          ]),
        }}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={tableData.map((data) => ({
        ...data,
        projectId: undefined,
        name: ResourceName({
          name: data.name,
          resourceType: resourceTypePlural,
          detailsPageUrl: joinPaths([
            navigationRoot as '/projects/:projectId/environments/:environmentId',
            resourceTypePlural,
            String(data.id) as ':resourceId',
          ]),
        }),
        stack: ResourceStack(data as any),
        current_version: ResourceCurrentVersion(data as any),
        repository: ResourceRepository(data as any),
        provider: ResourceProvider(data as any),
        command: ResourceCommand(data as any),
        server_region: ResourceServerRegion(data as any),
        network_region: ResourceNetworkRegion(data as any),
        subnet_zone: ResourceSubnetZone(data as any),
        cidr_block: ResourceCidrBlock(data as any),
        ip_address: ResourceIpAddress(data as any),
        protocol: ResourceProtocol(data as any),
        direction: ResourceDirection(data as any),
        frequency: ResourceFrequency(data as any),
        created_at: formatDateTime(data.created_at),
        updated_at: formatDateTime(data.updated_at),
        active: ResourceStatus(data as any),
        ssl_certificate_status: ResourceStatus(data as any),
        credential: ResourceCredential(data as any),
      }))}
      navigateCallback={navigateCallback}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      emptyTableImage={DEFAULT_EMPTY_TABLE_IMAGE}
      resourceTypeHumanReadable={
        label[camelCase(resourceType) as CamelCase<typeof resourceType>]
      }
      schema={tableSchema}
      actions={{
        link: resourceTypePlural !== 'subnets' ? showManageButton : undefined,
        add: resourceTypePlural === 'subnets' ? showManageButton : undefined,
        deploy: supportedOperations.includes('deploy'),
        unlink: canResourceTypeBeUnlinked,
      }}
    />
  )
}

export { LinkedResourceTable }

function ResourceDetails() {
  const params = useParams({ strict: false }) as ResourceDetailsProps
  const navigate = useNavigate()
  const { projectId, environmentId, teamId } = params
  const resourceTypePlural = getLastResourceTypeFromUrl(location.pathname)
  const resourceId = getResourceIdFromUrl(resourceTypePlural)

  const { data: staticResourceData, isLoading: isLoadingStaticData } =
    useStaticResourceType(resourceTypePlural ?? '')
  const { data: permissions } = useStaticPermissions()
  const resourceSupportedOperations = useMemo(
    () =>
      staticResourceData?.supported_operations
        .map(({ operation }) => operation)
        .filter(isDefined) ?? [],
    [
      staticResourceData,
    ]
  )
  const resourcesCanBeLinkedTo = useMemo(
    () =>
      staticResourceData?.can_be_parent_of
        .map((parentResource) => ({
          ...parentResource,
          linkType: 'parent',
        }))
        .concat(
          staticResourceData.can_be_child_of.map((childResource) => ({
            ...childResource,
            linkType: 'child',
          }))
        )
        .map(
          ({
            linkType,
            resource_type,
            resource_type_human_readable,
            resource_type_human_readable_plural,
            can_be_linked,
          }) => ({
            linkType: linkType as React.ComponentPropsWithoutRef<
              typeof LinkedResourceTable
            >['linkType'],
            resourceTypeCanBeLinked: can_be_linked,
            resourceType: resource_type as ResourceType,
            resourceTypeHumanReadablePlural:
              resource_type_human_readable_plural ??
              `${resource_type_human_readable}s`,
          })
        )
        .sort(
          (
            { resourceTypeHumanReadablePlural: left },
            { resourceTypeHumanReadablePlural: right }
          ) => {
            if (left < right) return -1
            if (left > right) return 1
            return 0
          }
        ) ?? [],
    [
      staticResourceData,
    ]
  )
  const resources = useResource({
    resourceTypePlural: resourceTypePlural ?? '',
    resourceId: int(resourceId),
    teamId: int(teamId),
    pipelineId: int(
      getPipelineIdFromParams({
        params,
      })
    ),
  })
  const {
    data: resourceData,
    isError,
    error,
    isLoading: isLoadingResourceData,
  } = useBreadcrumbState(
    isDefined(resourceTypePlural) && resourceTypePlural in resources
      ? resources[resourceTypePlural as keyof typeof resources]
      : {
          data: undefined,
          isValidating: false,
          isLoading: false,
          isError: false,
          error: undefined,
        }
  )

  useEffect(() => {
    // TODO: Refactor this useEffect to onSuccess callback
    // when useResource hook supports passing other props
    // to resources hooks
    if (resourceTypePlural !== 'servers') return
    if (!isDefined(resourceData)) return

    if ('hostname' in resourceData) {
      const isSelfHosted = resourceData.provider_name === 'self-hosted'
      if (!isSelfHosted) return

      const serverFinishedProcess = [
        'running',
        'stopped',
        'restarting',
        'deleted',
        'completed',
        'failed',
      ].includes(resourceData.status)
      if (serverFinishedProcess) return

      const pathname = useLocation().pathname
      const pathToServerConnect = path.join(pathname, 'connect')
      navigate({ to: pathToServerConnect })
    }
  }, [
    resourceTypePlural,
    resourceData,
    navigate,
  ])

  if (
    !isDefined(resourceTypePlural) ||
    !isObjectKeyValidator(resources)(resourceTypePlural)
  ) {
    return <NotFound />
  }

  if (isLoadingStaticData) return <Loading />

  if (isError && isDefined(error)) {
    console.error(parseApiError(error).formError.apiMessage)
  }

  const tabsData = [
    {
      tabId: 'details',
      label: 'details',
      component: isLoadingResourceData ? (
        <Loading />
      ) : (
        <ViewDetails
          data={[
            {
              label:
                formatResourceTypePluralToHumanReadable(resourceTypePlural),
              items: isObjectKeyValidator(RESOURCE_FIELDS)(resourceTypePlural)
                ? RESOURCE_FIELDS[resourceTypePlural]
                    .map((fieldName) =>
                      isDefined(resourceData)
                        ? resourceDataToDetails[fieldName](resourceData)
                        : undefined
                    )
                    .filter(isDefined)
                : [],
            },
            {
              label: 'Deployment',
              items:
                resourceTypePlural === 'applications'
                  ? deploymentSection
                      .map((fieldName) =>
                        isDefined(resourceData)
                          ? resourceDataToDetails[fieldName](resourceData)
                          : undefined
                      )
                      .filter(isDefined)
                  : [],
            },
            ...(isDefined(resourceData) &&
            'permissions' in resourceData &&
            isDefined(permissions)
              ? permissions.map(
                  ({
                    permissions,
                    human_readable: label,
                    resource_type: permissionResourceType,
                  }) => ({
                    label,
                    items: permissions.map((permission) => ({
                      label: permission.human_readable,
                      value: resourceData.permissions.includes(
                        `${permissionResourceType}:${permission.name}`
                      ),
                    })),
                  })
                )
              : []),
            {
              label: undefined,
              items: [
                isResourceTypePlural(resourceTypePlural)
                  ? ('last_action_status' as const)
                  : undefined,
                ...detailsSection,
              ]
                .map((fieldName) =>
                  isDefined(fieldName) && isDefined(resourceData)
                    ? resourceDataToDetails[fieldName](resourceData)
                    : undefined
                )
                .filter(isDefined),
            },
          ].filter(({ items }) => items.length > 0)}
        />
      ),
    },
    isResourceTypePlural(resourceTypePlural) &&
      resourceTypePluralToSettingsList[resourceTypePlural].includes(
        'pipelines'
      ) && {
        tabId: 'pipelines',
        label: 'pipelines',
        component: (
          <TabTableWrapper>
            <PipelinesSummaryTable
              resourceType={resourceTypePlural}
              projectId={projectId}
              environmentId={environmentId}
              resourceId={resourceId}
            />
          </TabTableWrapper>
        ),
      },
    ...(isResourceTypePlural(resourceTypePlural) &&
    !resourceTypePluralWithLinkedResourcesHidden.includes(resourceTypePlural)
      ? resourcesCanBeLinkedTo
          .map(
            ({
              linkType,
              resourceType: childResourceType,
              resourceTypeHumanReadablePlural,
              resourceTypeCanBeLinked,
            }) => ({
              tabId: `${childResourceType}s` as const,
              label: resourceTypeHumanReadablePlural,
              component: (
                <TabTableWrapper>
                  <LinkedResourceTable
                    linkType={linkType}
                    parentResourceType={resourceTypePlural}
                    parentResourceId={resourceId}
                    resourceType={childResourceType}
                    showManageButton={
                      !!resourceTypeCanBeLinked ||
                      /**
                       * This is a temporary fix, subnets will be moved to a first level environment resource type
                       *
                       * After that change, remove this hotfix
                       */
                      (resourceTypePlural === 'networks' &&
                        childResourceType === 'subnet')
                    }
                    supportedOperations={resourceSupportedOperations}
                  />
                </TabTableWrapper>
              ),
            })
          )
          .toSorted(
            ({ tabId: left }, { tabId: right }) =>
              environmentResourceTypePluralOptions.indexOf(left) -
              environmentResourceTypePluralOptions.indexOf(right)
          )
      : []),
    isResourceTypePlural(resourceTypePlural) &&
      resourceTypePluralToSettingsList[resourceTypePlural].includes(
        'variables'
      ) && {
        tabId: 'variables',
        label: 'variables',
        component: (
          <TabTableWrapper>
            <VariablesSummaryTable
              resourceType={resourceTypePlural}
              projectId={projectId}
              environmentId={environmentId}
              resourceId={resourceId}
            />
          </TabTableWrapper>
        ),
      },
    isResourceTypePlural(resourceTypePlural) &&
      resourceTypePluralToSettingsList[resourceTypePlural].includes(
        'files'
      ) && {
        tabId: 'files',
        label: 'configuration files',
        component: (
          <TabTableWrapper>
            <FilesSummaryTable
              resourceType={resourceTypePlural}
              projectId={projectId}
              environmentId={environmentId}
              resourceId={resourceId}
            />
          </TabTableWrapper>
        ),
      },
    isResourceTypePlural(resourceTypePlural) &&
      resourceTypePluralToSettingsList[resourceTypePlural].includes(
        'children'
      ) && {
        tabId: 'used-by',
        label: 'used by',
        component: (
          <TabTableWrapper>
            <ChildrenSummaryTable
              resourceTypePlural={resourceTypePlural}
              resourceId={resourceId}
            />
          </TabTableWrapper>
        ),
      },
    resourceTypePlural === 'pipelines' && {
      tabId: 'steps',
      label: label.steps,
      component: (
        <TabTableWrapper>
          <PipelineSteps />
        </TabTableWrapper>
      ),
    },
  ].filter(
    Boolean as unknown as <T>(x: T | undefined | false) => x is T
  ) satisfies React.ComponentPropsWithoutRef<typeof Tabs>['data']

  const tabAnchor = location.hash.slice(1)
  const tabAnchorIndex = Math.max(
    tabsData.findIndex(({ tabId }) => tabId === tabAnchor),
    0
  )

  return (
    <Tabs
      data={tabsData}
      currentTabIndex={tabAnchorIndex}
      onTabClick={({ index }) => {
        const tabData = tabsData.at(index)
        if (!isDefined(tabData)) return
        location.hash = `#${tabData.tabId}`
      }}
    />
  )
}

export { ResourceDetails }
