import React from 'react'

import Tooltip from 'src/components/Tooltip'
import { EMPTY_CONTENT } from 'src/constants/content'
import { isDefined } from 'src/utils/type-guards'

/**
 * Static columns that are not dependent off some specific props
 * The order in 'STATIC_COLUMNS' is reflected in the table
 */
const STATIC_COLUMNS = (
  [
    { accessor: 'name' },
    { accessor: 'key' },
    { accessor: 'hostname' },
    { accessor: 'project_name' },
    { accessor: 'team_name' },
    { accessor: 'role' },
    { accessor: 'stack' },
    { accessor: 'command' },
    { accessor: 'provider' },
    { accessor: 'region' },
    { accessor: 'region_zone', Header: 'region / zone' },
    { accessor: 'ip_address' },
    { accessor: 'cidr_block', Header: 'cidr block / ip range' },
    { accessor: 'repository' },
    { accessor: 'current_version' },
    { accessor: 'operation_type' },
    { accessor: 'value' },
    { accessor: 'port' },
    { accessor: 'target' },
    { accessor: 'frequency' },
    { accessor: 'run_as_user' },
    { accessor: 'fingerprint' },
    { accessor: 'version' },
    { accessor: 'type' },
    { accessor: 'description' },
    { accessor: 'email' },
    { accessor: 'protocol' },
    { accessor: 'direction' },
    { accessor: 'created_at' },
    { accessor: 'updated_at' },
    { accessor: 'status' },
  ] as const
).map((column) => ({
  ...column,
  Cell: ({ value }: { value: React.ReactNode }) => {
    if (!isDefined(value)) return <>{EMPTY_CONTENT}</>

    return (
      <Tooltip
        title={value}
        enableOnlyWithEllipsisPoints
      >
        {value}
      </Tooltip>
    )
  },
}))

const ACTION_ICON_SIZE = 18

export { ACTION_ICON_SIZE, STATIC_COLUMNS }
