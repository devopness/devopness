import { useMemo } from 'react'
import { Alert } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { camelCase } from 'lodash'
import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import {
  ResourceName,
  ResourceValue,
} from 'src/components/ResourcesSummary/utils'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import {
  formatResourceTypePluralToSingular,
  resourceTypeHumanReadable as label,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { paths, RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { SUPPORTED_RESOURCE_TYPES as VARIABLE_RESOURCE_TYPES } from 'src/pages/Variables/utils'
import { useVariables } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { CamelCase } from 'src/utils/type-guards'
import { isObjectKeyValidator, isValidResourceId } from 'src/utils/type-guards'

type VariablesSummaryTableProps = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'resourceType' | 'resourceId'
> & {
  type?: 'files' | 'variables'
}

function VariablesSummaryTable({
  resourceType: resourceTypePlural,
  resourceId,
  type = 'variables',
}: VariablesSummaryTableProps) {
  const navigate = useNavigate()
  const currentPathname = location.pathname as Exclude<
    (typeof paths.environments.resources.details)[number],
    `${string}/pipelines/${string}`
  >
  const variableTypeHumanReadable = label[formatTextToSingular(type)]

  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data,
    pageCount,
    isLoading: isLoadingVariableList,
  } = useBreadcrumbState(
    useVariables({
      resourceType: resourceTypePlural,
      resourceId: int(resourceId),
      page: currentPage ?? undefined,
      options: {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      },
    })
  )

  const tableData = useMemo(
    () =>
      // TODO: Remove this filter when the Devopness API only returns variables in `GET /variables` (https://devopness.atlassian.net/browse/DVN-12353)
      data.filter((variable) => type.startsWith(variable.type)),
    [
      data,
      type,
    ]
  )

  const resourceType = isResourceTypePlural(resourceTypePlural)
    ? formatResourceTypePluralToSingular(resourceTypePlural)
    : undefined
  if (!VARIABLE_RESOURCE_TYPES.includes(resourceType)) {
    return (
      <Alert
        alertDescription={`Resource does not support ${type}`}
        type="error"
      />
    )
  }

  const navigateCallback: Parameters<
    typeof ResourceSummaryTable
  >[0]['navigateCallback'] = (action, rowData) => {
    const actionPathMapper = {
      deploy: joinPaths([
        currentPathname,
        'deploy',
      ]),
      remove: joinPaths([
        currentPathname,
        type,
        String(rowData.id) as
          | ':variableId'
          | ':configFileId',
        'remove',
      ]),
      add: joinPaths([
        currentPathname,
        type,
        'add',
      ]),
    } as const satisfies {
      [key in typeof action]?: string
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return

    navigate({
      to: actionPathMapper[action] as any,
      state: {
        [formatResourceTypePluralToSingular(type)]: JSON.stringify(
          tableData.find(({ id }) => rowData.id === id)
        ),
      } as any,
    })
  }

  if (!isLoadingVariableList && tableData.length === 0) {
    const resourceTypeHumanReadable =
      label[camelCase(resourceType) as CamelCase<typeof resourceType>]

    const emptyPageSubtitle =
      type === 'variables'
        ? `
      Add a ${label.variable} to this ${resourceTypeHumanReadable} to
      set and manage key-value pairs for customizing
      configuration settings, including target ${label.servers}
      and other parameters.`
        : `
      Add a ${label.file} to your ${resourceTypeHumanReadable} to manage
      settings and environment variables, ensuring proper setup
      for your ${resourceTypeHumanReadable}.`

    return (
      <EmptyPage
        icon={resourceTypeToIcon[formatTextToSingular(type)]}
        title={`No ${variableTypeHumanReadable} linked to this ${resourceTypeHumanReadable} yet`}
        subtitle={emptyPageSubtitle}
        description={`
          To add a ${variableTypeHumanReadable} to your ${resourceTypeHumanReadable},
          click \`ADD ${variableTypeHumanReadable.toUpperCase()}\`
        `}
        buttonProps={{
          icon: 'plus',
          label: `add ${variableTypeHumanReadable}`,
          url: joinPaths([
            currentPathname,
            type,
            'add',
          ]),
        }}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={tableData.map((data) => {
        const name = ResourceName({
          name: getResourceName(data),
          resourceType: 'variables',
          detailsPageUrl: isValidResourceId(data.id)
            ? joinPaths([
                currentPathname,
                type,
                String(data.id) as
                  | ':variableId'
                  | ':configFileId',
              ])
            : undefined,
          hideDefaultResourceIcon: true,
          tooltip: data.description ?? undefined,
        })

        return {
          ...data,
          projectId: undefined,
          name,
          key: name,
          created_at: isValidResourceId(data.id)
            ? formatDateTime(data.created_at)
            : undefined,
          updated_at: isValidResourceId(data.id)
            ? formatDateTime(data.updated_at)
            : undefined,
          value: ResourceValue(data),
        }
      })}
      navigateCallback={navigateCallback}
      pageCount={pageCount}
      isLoading={isLoadingVariableList}
      pagination={pagination}
      resourceTypeHumanReadable={variableTypeHumanReadable}
      schema={RESOURCE_SCHEMAS[type]}
      actions={{
        add: true,
        remove: true,
      }}
    />
  )
}

export { VariablesSummaryTable }
