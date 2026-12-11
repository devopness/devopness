import { useMemo } from 'react'
import { Alert } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { camelCase } from 'lodash'
import { isConfigFileSymlink } from 'src/components/Forms/ConfigurationFiles/helpers'
import { SUPPORTED_RESOURCE_TYPES as VARIABLE_RESOURCE_TYPES } from 'src/components/Forms/Variables/utils'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import {
  ResourceName,
  ResourceValue,
} from 'src/components/ResourcesSummary/utils'
import {
  formatResourceTypePluralToSingular,
  resourceTypeHumanReadable as label,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useVariables } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { CamelCase } from 'src/utils/typeGuards'
import {
  isDefined,
  isObjectKeyValidator,
  isValidResourceId,
} from 'src/utils/typeGuards'

type VariablesSummaryTableProps = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'resourceType' | 'resourceId'
> & {
  type?: 'files' | 'variables'
  compact?: boolean
}

function VariablesSummaryTable({
  resourceType: resourceTypePlural,
  resourceId,
  type = 'variables',
  compact,
}: VariablesSummaryTableProps) {
  const navigate = useNavigate()
  const currentPathname = window.location.pathname as `/${string}/${string}`
  const currentListUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`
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
      data.filter((variable) => {
        if (type === 'files') {
          return (
            variable.type === 'file' ||
            isConfigFileSymlink({
              type: variable.type,
            })
          )
        }

        return type.startsWith(variable.type)
      }),
    [data, type]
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
    typeof ResourcesSummary
  >[0]['navigateCallback'] = (action, rowData) => {
    const rowId = int(rowData.id)

    const actionPathMapper: Record<string, any> = {
      deploy: joinPaths([currentPathname, 'deploy']),
      edit: isValidResourceId(rowId)
        ? `${joinPaths([
            currentPathname,
            type,
            String(rowId) as any,
            'edit',
          ])}?${new URLSearchParams({
            returnTo: currentListUrl,
          }).toString()}`
        : undefined,
      remove: `${joinPaths([
        currentPathname,
        type,
        String(rowId) as any,
        'remove',
      ])}?${new URLSearchParams({
        returnTo: currentListUrl,
      }).toString()}`,
      add: joinPaths([currentPathname, type, 'add']),
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return
    if (!isDefined(actionPathMapper[action])) return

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
        compact={compact}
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
          url: joinPaths([currentPathname, type, 'add']),
        }}
      />
    )
  }

  return (
    <ResourcesSummary
      compact={compact}
      data={tableData.map((data) => {
        const detailsPageUrl = isValidResourceId(data.id)
          ? (joinPaths([currentPathname, type, String(data.id) as any]) as any)
          : undefined

        const namePlain = getResourceName(data)

        const name = ResourceName({
          name: namePlain,
          detailsPageUrl,
          resourceType: 'variables',
          hideDefaultResourceIcon: true,
          tooltip: data.description ?? undefined,
        })

        return {
          ...data,
          projectId: undefined,
          name,
          key: name,
          detailsPageUrl,
          namePlain: namePlain?.replace('.', ''),
          cardHeaderLabel: RESOURCE_SCHEMAS[type][0].label,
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
        edit: true,
      }}
      onAdd={() =>
        navigate({
          to: joinPaths([currentPathname, type, 'add']) as any,
        })
      }
      primaryActionType="add"
    />
  )
}

export { VariablesSummaryTable }
