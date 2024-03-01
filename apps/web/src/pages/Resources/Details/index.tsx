import React, { useEffect, useMemo, useState } from 'react'

import { useStaticResourceType, useStaticPermissions } from '@hooks/static'
import { globalHistory, useNavigate, useParams } from '@reach/router'
import path from 'path'

import {
  SETTINGS_BY_RESOURCE_TYPE,
  deploymentSection,
  detailsSection,
  resourceTypeSection,
} from './helpers'
import { TabTableWrapper } from './styled'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { ResourceTabs } from 'src/components/ResourceTabs'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import type {
  DevopnessResourceTypePlural,
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { resourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import { FilesSummaryTable } from 'src/pages/ConfigurationFiles/Summary'
import { PipelinesSummaryTable } from 'src/pages/Pipelines/Summary'
import { VariablesSummaryTable } from 'src/pages/Variables/Summary'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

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

function LinkedResourceTable({
  parentResourceType: parentResourceTypePlural,
  resourceType,
  parentResourceId,
  showManageButton,
  linkType,
}: Pick<
  RouteParams,
  'parentResourceType' | 'parentResourceId' | 'resourceType'
> & {
  showManageButton: boolean
  linkType: NonNullable<
    Parameters<typeof useResourceLinksByLinkType>[0]['linkType']
  >
}) {
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const { data, isLoading } = useResourceLinksByLinkType(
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
  const tableData = useMemo(
    () =>
      data
        ?.map((resource) => ({
          type: resource.resource_type as ResourceType,
          ...resource.linked_resource_data,
        }))
        .filter(({ type }) => type === resourceType) ?? [],
    [
      data,
      resourceType,
    ]
  )
  const environmentBasePath = location.pathname.split('/').slice(0, 5).join('/')
  const CHILD_RESOURCE = [
    'subnet',
    'ssl-certificate',
  ] satisfies ResourceType[]
  const navigationRoot = CHILD_RESOURCE.includes(
    resourceType as (typeof CHILD_RESOURCE)[number]
  )
    ? location.pathname
    : environmentBasePath
  const navigateCallback: Parameters<
    typeof ResourceSummaryTable
  >[0]['navigateCallback'] = (action, rowData) => {
    const action_path_mapper: Record<typeof action, string> = {
      details: path.join(
        navigationRoot,
        `${resourceType}s`,
        String(rowData.id)
      ),
      deploy: path.join(
        navigationRoot,
        `${resourceType}s`,
        String(rowData.id),
        'run-pipeline'
      ),
      remove: path.join(
        location.pathname,
        'linked-resources',
        `${resourceType}s`,
        String(rowData.id),
        'unlink'
      ),
      manage: path.join(
        location.pathname,
        'linked-resources',
        'link',
        `${resourceType}s`
      ),
    }
    navigate(action_path_mapper[action], {
      state: {
        [resourceType ?? 'resource']: JSON.stringify(rowData),
      },
    })
  }

  if (!isDefined(resourceType)) return <></>

  return (
    <ResourceSummaryTable
      resourceType={resourceType as ResourceType}
      data={tableData}
      basePath={path.join(navigationRoot, `${resourceType}s`)}
      navigateCallback={navigateCallback}
      isLoading={isLoading}
      pagination={pagination}
      schema={{
        name: true,
        created_at: true,
        updated_at: true,
        actions: {
          manage: showManageButton,
          deploy: true,
          remove: showManageButton,
        },
      }}
    />
  )
}

function ResourceDetails() {
  const params = useParams<ResourceDetailsProps>()
  const navigate = useNavigate()
  const { projectId, environmentId, teamId } = params
  const resourceId =
    params.roleId ??
    params.teamId ??
    params.teamMemberId ??
    params.pipelineId ??
    params.resourceId
  const resourceType = params.roleId
    ? 'roles'
    : params.teamId
      ? 'teams'
      : params.teamMemberId
        ? 'members'
        : params.pipelineId
          ? 'pipelines'
          : params.resourceType

  const { data: staticResourceData, isLoading: isLoadingStaticData } =
    useStaticResourceType(resourceType ?? '')
  const { data: permissions } = useStaticPermissions()
  const resourcesCanBeLinkedTo = useMemo(
    () =>
      staticResourceData?.can_be_parent_of
        .map((parentResource) => ({ ...parentResource, linkType: 'parent' }))
        .concat(
          staticResourceData.can_be_child_of.map((childResource) => ({
            ...childResource,
            linkType: 'child',
          }))
        )
        /**
         * TODO: remove this filter when API is able to list ssl certificates from environment
         *
         * @see {@link https://api-docs.devopness.com/#tag/Environments/operation/getEnvironment getEnvironment}
         */
        .filter(({ resource_type }) => resource_type !== 'ssl-certificate')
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
    resourceType: resourceType ?? '',
    resourceId: int(resourceId),
    teamId: int(teamId),
  })
  const { data: resourceData, isLoading: isLoadingResourceData } =
    useBreadcrumbState(
      isDefined(resourceType) && resourceType in resources
        ? resources[resourceType as keyof typeof resources]
        : {
            data: undefined,
            isValidating: false,
            isLoading: false,
            isError: false,
          }
    )

  useEffect(() => {
    // TODO: Refactor this useEffect to onSuccess callback
    // when useResource hook supports passing other props
    // to resources hooks
    if (resourceType !== 'servers') return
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

      const pathToServerSetup = path.join(location.pathname, 'setup')
      navigate(pathToServerSetup)
    }
  }, [
    resourceType,
    resourceData,
    navigate,
  ])

  const [
    tabIndex,
    setTabIndex,
  ] = useState(0)

  useEffect(() => {
    const removeListener = globalHistory.listen(() => {
      // Set focus to Details tab on route change
      //
      // Without this listener, navigating between
      // Details pages does not reset the tab index
      setTabIndex(0)
    })

    return () => {
      removeListener()
    }
  }, [])

  if (isLoadingStaticData) return <Loading />

  const tabsData = [
    {
      label: 'details',
      component: isLoadingResourceData ? (
        <Loading />
      ) : (
        <ViewDetails
          data={[
            {
              label:
                isDefined(resourceType) &&
                resourceType in resourceTypePluralToHumanReadable
                  ? resourceTypePluralToHumanReadable[
                      resourceType as keyof typeof resourceTypePluralToHumanReadable
                    ]
                  : 'Resource',
              items: resourceTypeSection
                .map((callback) =>
                  isDefined(resourceData) ? callback(resourceData) : undefined
                )
                .filter(isDefined),
            },
            {
              label: 'Deployment',
              items: deploymentSection
                .map((callback) =>
                  isDefined(resourceData) ? callback(resourceData) : undefined
                )
                .filter(isDefined),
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
              items: detailsSection
                .map((callback) =>
                  isDefined(resourceData) ? callback(resourceData) : undefined
                )
                .filter(isDefined),
            },
          ].filter(({ items }) => items.length > 0)}
        />
      ),
    },
    isDefined(resourceType) &&
      SETTINGS_BY_RESOURCE_TYPE.pipeline.includes(
        resourceType as ResourceTypePlural | DevopnessResourceTypePlural
      ) && {
        label: 'pipelines',
        component: (
          <TabTableWrapper>
            <PipelinesSummaryTable
              resourceType={resourceType}
              projectId={projectId}
              environmentId={environmentId}
              resourceId={resourceId}
              showOnlyDeployAction
            />
          </TabTableWrapper>
        ),
      },
    ...resourcesCanBeLinkedTo.map(
      ({
        linkType,
        resourceType: childResourceType,
        resourceTypeHumanReadablePlural,
        resourceTypeCanBeLinked,
      }) => ({
        label: resourceTypeHumanReadablePlural,
        component: (
          <TabTableWrapper>
            <LinkedResourceTable
              linkType={linkType}
              parentResourceType={resourceType}
              parentResourceId={resourceId}
              resourceType={childResourceType}
              showManageButton={
                !!resourceTypeCanBeLinked && resourceType !== 'ssl-certificates'
              }
            />
          </TabTableWrapper>
        ),
      })
    ),
    isDefined(resourceType) &&
      SETTINGS_BY_RESOURCE_TYPE.variable.includes(
        resourceType as ResourceTypePlural | DevopnessResourceTypePlural
      ) && {
        label: 'variables',
        component: (
          <TabTableWrapper>
            <VariablesSummaryTable
              resourceType={resourceType}
              projectId={projectId}
              environmentId={environmentId}
              resourceId={resourceId}
              showManageButton
            />
          </TabTableWrapper>
        ),
      },
    isDefined(resourceType) &&
      SETTINGS_BY_RESOURCE_TYPE.file.includes(
        resourceType as ResourceTypePlural | DevopnessResourceTypePlural
      ) && {
        label: 'configuration files',
        component: (
          <TabTableWrapper>
            <FilesSummaryTable
              resourceType={resourceType}
              projectId={projectId}
              environmentId={environmentId}
              resourceId={resourceId}
              showManageButton
            />
          </TabTableWrapper>
        ),
      },
  ].filter(
    Boolean as unknown as <T>(x: T | undefined | false) => x is T
  ) satisfies React.ComponentPropsWithoutRef<typeof ResourceTabs>['data']

  return (
    <ResourceTabs
      data={tabsData}
      currentTabIndex={tabIndex}
      onTabClick={({ index }) => setTabIndex(index)}
    />
  )
}

export { ResourceDetails }
