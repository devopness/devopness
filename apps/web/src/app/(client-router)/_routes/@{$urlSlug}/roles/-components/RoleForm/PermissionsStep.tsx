import { useEffect, useMemo } from 'react'
import type { OptionProps } from '@components/Forms'
import { Text } from '@components/Forms'
import Table from '@components/Table'
import { RowVariation } from '@components/Table/Loading'
import { ErrorMessage } from '@devopness/ui-react'
import type { useStaticPermissions } from '@hooks/static'
import isEmpty from 'lodash/isEmpty'
import type { NestedValue } from 'react-hook-form'
import { useFormContext } from 'react-hook-form'
import type { Cell, Column } from 'react-table'
import TableWrapper from 'src/common/TableWrapper'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { extractNestedPermissionError } from 'src/helpers/form-errors'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

import { PermissionSelectCell } from './PermissionsStep/PermissionSelectCell'
import { StyledWrapper } from './styled'

const LOADING_TABLE_SCHEMA = [
  {
    name: 'resource type',
    rowVariation: RowVariation.BAR_EFFECT,
  },
  {
    name: 'permissions',
    rowVariation: RowVariation.BAR_EFFECT,
  },
] as const

type PermissionRelation = ReturnType<
  typeof useStaticPermissions
>['data'][number]

type PermissionsStepFormData = {
  permissions: NestedValue<{
    [resource_type in string]: Required<
      Pick<PermissionRelation, 'resource_type' | 'human_readable'>
    > & {
      operations: Required<
        Pick<
          ReturnType<
            typeof useStaticPermissions
          >['data'][number]['permissions'][number],
          'name' | 'human_readable'
        >
      >[]
    }
  }>
}

type PermissionsStepProps = {
  isEditRoute: boolean
  permissions: ReturnType<typeof useStaticPermissions>['data']
}

function PermissionsStep({ isEditRoute, permissions }: PermissionsStepProps) {
  const { formState, setValue, register, clearErrors } =
    useFormContext<PermissionsStepFormData>()

  const resourceTypeToPermissionOptionsList = permissions.reduce(
    (operationMapper, { resource_type, permissions, human_readable }) => ({
      ...operationMapper,
      [resource_type]: {
        resource_type,
        human_readable,
        options: permissions.map(({ name, human_readable }) => ({
          label: human_readable,
          value: name,
        })),
      },
    }),
    {} as Record<
      string,
      {
        resource_type: string
        human_readable: string
        options: OptionProps<string>[]
      }
    >
  )

  useEffect(() => {
    register('permissions', {
      validate: (value) => {
        if (!isEmpty(value)) {
          return true
        }

        return `Select at least one permission for the ${label.role}`
      },
    })
  }, [
    register,
  ])

  const { permissions: selectedPermissions } =
    useFormValues<PermissionsStepFormData>()

  const tableData =
    (
      Object.keys(
        resourceTypeToPermissionOptionsList ?? {}
      ).toSorted() as PermissionRelation['resource_type'][]
    )
      .map((resourceType) => resourceTypeToPermissionOptionsList[resourceType])
      .filter(isDefined) ?? []

  const columns: Column<(typeof tableData)[number]>[] = useMemo(
    () => [
      {
        accessor: 'human_readable',
        Header: LOADING_TABLE_SCHEMA[0]['name'],
      },
      {
        accessor: 'options',
        Header: LOADING_TABLE_SCHEMA[1]['name'],
        Cell: ({
          value: options,
          row,
        }: Pick<
          Cell<
            (typeof tableData)[number],
            (typeof tableData)[number]['options']
          >,
          'value' | 'row'
        >) => {
          const permissionError = extractNestedPermissionError(
            formState.errors,
            row.original.resource_type
          )

          return (
            <PermissionSelectCell
              resourceType={row.original.resource_type}
              humanReadable={row.original.human_readable}
              options={options}
              selectedPermissions={selectedPermissions}
              permissionError={permissionError}
              clearErrors={clearErrors}
              setValue={setValue}
            />
          )
        },
      },
    ],
    [
      clearErrors,
      formState.errors,
      selectedPermissions,
      setValue,
    ]
  )

  return (
    <StyledWrapper width="25rem">
      <Text
        title={`Access permissions for ${label.team} ${label.members} of this ${label.role}`}
        subTitle="Select which operations will be allowed on each resource type. Combine permissions to create the exact access level you need."
      />
      <TableWrapper
        loadingTableCells={LOADING_TABLE_SCHEMA}
        isLoading={isEditRoute && !isDefined(selectedPermissions)}
      >
        <Table<(typeof tableData)[number]>
          columns={columns}
          data={tableData}
          hoverColor={getColor('indigo.10')}
          alignEndLastColumn={false}
          cellOverflowVisible
          cellWidth="100%"
          cellMaxWidth="none"
        />
      </TableWrapper>
    </StyledWrapper>
  )
}

export { PermissionsStep }
export type { PermissionsStepFormData }
