import { useEffect, useMemo } from 'react'
import type { NestedValue } from 'react-hook-form'
import { useFormContext } from 'react-hook-form'
import type { Cell, Column } from 'react-table'

import { ErrorMessage } from '@devopness/ui-react'
import type { useStaticPermissions } from '@hooks/static'
import { isEmpty } from 'lodash'

import { StyledWrapper } from './styled'
import TableWrapper from 'src/common/TableWrapper'
import type { OptionProps } from 'src/components/Forms'
import { Select, Text } from 'src/components/Forms'
import Table from 'src/components/Table'
import { RowVariation } from 'src/components/Table/Loading'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'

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
        >) => (
          <Select
            isMulti
            key={row.original.resource_type}
            options={options}
            onChange={(selectedOptions) => {
              clearErrors('permissions')
              if (!selectedOptions) return
              setValue('permissions', {
                ...selectedPermissions,
                [row.original.resource_type]: {
                  human_readable: row.original.human_readable,
                  resource_type: row.original.resource_type,
                  operations: Array.isArray(selectedOptions)
                    ? selectedOptions.map(({ label, value }) => ({
                        human_readable: label,
                        name: value,
                      }))
                    : [],
                },
              })
            }}
            defaultValue={selectedPermissions?.[
              row.original.resource_type
            ]?.operations.map(({ human_readable, name }) => ({
              label: human_readable ?? '',
              value: name,
            }))}
            menuPortalTarget={
              typeof window !== 'undefined' ? document.body : null
            }
            menuPosition="fixed"
            styles={{
              menuPortal: (base) => ({
                ...base,
              }),
            }}
          />
        ),
      },
    ],
    [
      clearErrors,
      selectedPermissions,
      setValue,
    ]
  )

  return (
    <StyledWrapper width="25rem">
      <Text
        title={`Access permissions for ${label.members} of this ${label.role}`}
        subTitle={`
          Check which operations will be allowed on each resource in an ${label.environment}.
        `}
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
      {formState.errors.permissions && (
        <ErrorMessage error={formState.errors.permissions} />
      )}
    </StyledWrapper>
  )
}

export type { PermissionsStepFormData }
export { PermissionsStep }
