import React, { useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import type { Column, Row } from 'react-table'

import { GenericText, Grid } from './styled'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import type { ResourceType } from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import type { Operation, Permission } from 'src/hooks/useUserPermissions'

interface listPermissionsProps {
  name: string
  resource_type: string
  value: {
    resource_type: ResourceType
    resource_type_human_readable: string
    operation: Operation
    operation_human_readable: string
    permission: Permission
  }
  isChecked?: boolean
  actions?: any
}

interface CheckboxTableProps {
  data: listPermissionsProps[]
  checkDefaults?: boolean
}

const setTooltipInTextTable = (value: string) => (
  <Tooltip
    title={value}
    enableOnlyWithEllipsisPoints
  >
    {value}
  </Tooltip>
)

function PermissionsCheckboxUtils({
  data,
  checkDefaults = false,
}: CheckboxTableProps) {
  const [
    selectedPermissions,
    setSelected,
  ] = useState<listPermissionsProps['value'][]>(() => {
    if (checkDefaults) {
      return data
        .filter((permission) => permission.isChecked)
        .map((permission) => permission.value)
    }

    return []
  })
  const [
    allChecked,
    setAllSelected,
  ] = useState<boolean>(false)

  const { formState, setValue, register, clearErrors } = useFormContext()

  const handleCheckboxClick = (value: listPermissionsProps['value']) => {
    if (formState.errors?.permissions) {
      clearErrors('permissions')
    }

    if (selectedPermissions.includes(value)) {
      setSelected((prev) => prev.filter((permission) => permission !== value))
    } else {
      setSelected((prev) => [
        ...prev,
        value,
      ])
    }
  }

  const handleHeaderCheckboxClick = (
    permissions: Row<listPermissionsProps>[]
  ) => {
    if (allChecked) {
      permissions.forEach((permission) => {
        handleCheckboxClick(permission.original.value)
      })
    } else {
      permissions.forEach((permission) => {
        const { value } = permission?.original
        if (!selectedPermissions.includes(value)) {
          handleCheckboxClick(value)
        }
      })
    }
  }

  const columns: Column<listPermissionsProps>[] = [
    {
      accessor: 'name',
      Header: (data) => (
        <GenericText>{data.rows[0]?.original?.resource_type}</GenericText>
      ),
      Cell: (data) => (
        <CellWrapper
          iconBackgroundColor={getColor('tailwind.blue.500')}
          value={setTooltipInTextTable(data.row?.original?.name)}
        />
      ),
    },
    {
      accessor: 'actions',
      Header: (data) => {
        const { rows: permissions } = data
        return (
          <Grid
            key="gridHeader"
            header
          >
            <MaterialCheckbox
              id="header"
              onClick={() => handleHeaderCheckboxClick(permissions)}
              isChecked={allChecked}
              error={formState.errors?.servers}
              size="medium"
            />
          </Grid>
        )
      },
      Cell: (data) => {
        const { value } = data.row?.original

        return (
          <Grid key={data.row.index}>
            <MaterialCheckbox
              id={value.permission}
              onClick={() => handleCheckboxClick(value)}
              isChecked={selectedPermissions.some(
                ({ permission }) => permission === value.permission
              )}
              error={formState.errors?.servers}
              size="medium"
            />
          </Grid>
        )
      },
    },
  ]

  useEffect(() => {
    if (data[0]?.resource_type) {
      register(data[0].resource_type)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (selectedPermissions.length === data.length) {
      setAllSelected(true)
    } else {
      setAllSelected(false)
    }
  }, [
    data.length,
    selectedPermissions,
  ])

  useEffect(() => {
    setValue(data[0].resource_type, {
      resource_type_human_readable: data[0].value.resource_type_human_readable,
      permissions: selectedPermissions,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    selectedPermissions,
  ])

  return (
    <Table<listPermissionsProps>
      columns={columns}
      data={data}
      hoverColor={getColor('background')}
    />
  )
}

export type { listPermissionsProps }
export { PermissionsCheckboxUtils }
