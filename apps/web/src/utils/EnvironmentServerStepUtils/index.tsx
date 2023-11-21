import React, { useState, useEffect, useCallback, Fragment } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import type { Column } from 'react-table'
import { Cell } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'

import { Grid, ErrorMessage } from './styled'
import TableWrapper from 'src/common/TableWrapper'
import { Label, Select, Text } from 'src/components/Forms'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')
interface EnvironmentServerStepUtilsProps {
  /**
   * Module name
   */
  moduleName: string
  /**
   * Environment currently open
   */
  openedEnvironment: SdkModels.Environment | null
  /**
   * list of servers already selected in the past
   */
  listSelectedServers?: number[]
}

interface ListEnvironmentServersProps {
  id: number
  name: string
  actions?: any
}

const setTooltipInTextTable = (value: string) => (
  <Tooltip
    title={value}
    enableOnlyWithEllipsisPoints
  >
    {value}
  </Tooltip>
)

const EnvironmentServerStepUtils = ({
  moduleName,
  openedEnvironment,
  listSelectedServers,
}: EnvironmentServerStepUtilsProps) => {
  const [
    tableData,
    setTableData,
  ] = useState<ListEnvironmentServersProps[]>([])
  const [
    indexListSelectedServers,
    setIndexListSelectedServers,
  ] = useState<number[]>([])
  const [
    allChecked,
    setAllChecked,
  ] = useState<boolean>(false)

  const { setValue, control, formState, clearErrors } = useFormContext()

  const handleServersLinkedToTheEnvironment = (
    newIndexListSelectedServers: number[]
  ) => {
    if (openedEnvironment !== null) {
      setIndexListSelectedServers(newIndexListSelectedServers)

      setValue('environment', {
        label: openedEnvironment.name,
        value: openedEnvironment.id,
        servers: newIndexListSelectedServers,
      })

      if (
        openedEnvironment?.servers.length === newIndexListSelectedServers.length
      ) {
        setAllChecked(true)
      }
    }
  }

  const filterActiveServer = (servers?: SdkModels.ServerRelation[]) => {
    if (servers && Array.isArray(servers)) {
      return servers.filter((server) => {
        return server.status === SdkModels.ActionStatus.Completed
      })
    }
    return []
  }

  const handleAllEnvironmentServers = (allChecked: boolean) => {
    const activeServers: SdkModels.ServerRelation[] = filterActiveServer(
      openedEnvironment?.servers
    )

    const indexListEnvironmentServers: number[] = activeServers.map(
      ({ id }) => id
    )
    const indexListSelectedServersCurrent = allChecked
      ? indexListEnvironmentServers
      : []

    handleServersLinkedToTheEnvironment(indexListSelectedServersCurrent)
    setIndexListSelectedServers(indexListSelectedServersCurrent)
    setAllChecked(allChecked)
  }

  const handleOneEnvironmentServers = (serverId: number) => {
    const activeServers: SdkModels.ServerRelation[] = filterActiveServer(
      openedEnvironment?.servers
    )
    const indexListEnvironmentServers: number[] = activeServers.map(
      ({ id }) => id
    )

    const isIncluded = indexListSelectedServers.includes(serverId)

    let indexListSelectedServersCurrent: number[] = []

    if (isIncluded) {
      const removeIndexServer = indexListSelectedServers.filter(
        (indexServer) => indexServer !== serverId
      )
      indexListSelectedServersCurrent = removeIndexServer
    } else {
      indexListSelectedServersCurrent = [
        ...indexListSelectedServers,
        serverId,
      ]
    }

    const numberServersSelected = indexListEnvironmentServers.length
    const currentNumberSelectedServers = indexListSelectedServersCurrent.length

    const isAllSelected = numberServersSelected === currentNumberSelectedServers

    handleServersLinkedToTheEnvironment(indexListSelectedServersCurrent)
    setIndexListSelectedServers(indexListSelectedServersCurrent)
    setAllChecked(isAllSelected)
  }

  const toggleServerSelection = (
    selectAllServers: boolean,
    serverId?: number
  ): void => {
    if (formState.errors?.environment || formState.errors?.servers) {
      clearErrors([
        'environment',
        'servers',
      ])
    }

    if (selectAllServers) {
      const allIsChecked = !allChecked
      handleAllEnvironmentServers(allIsChecked)
    } else if (serverId) {
      handleOneEnvironmentServers(serverId)
    }
  }

  const mountTableData = (environment: SdkModels.Environment): void => {
    if (environment.servers && Array.isArray(environment.servers)) {
      const activeServers = filterActiveServer(environment.servers)
      const environmentServers = activeServers.map((server) => ({
        id: server.id,
        name: server.hostname,
      }))

      setTableData(environmentServers)
    }
  }

  const noServerCheckedError = useCallback(() => {
    if (formState.errors?.servers && tableData.length) {
      return (
        <ErrorMessage
          className=""
          error={formState.errors?.servers}
        />
      )
    }
  }, [
    formState.errors,
    tableData,
  ])

  const columns: Column<ListEnvironmentServersProps>[] = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: (data) => (
        <CellWrapper
          icon="server"
          iconBackgroundColor={getColor('tailwind.blue.500')}
          value={setTooltipInTextTable(data.row.original.name)}
        />
      ),
    },
    {
      accessor: 'actions',
      Header: () => (
        <Grid
          key="gridHeader"
          header
        >
          <MaterialCheckbox
            id="header"
            onClick={() => toggleServerSelection(true)}
            isChecked={allChecked}
            error={formState.errors?.servers}
            disabled={!tableData.length}
            size="medium"
          />
        </Grid>
      ),
      Cell: (data) => {
        const isIncluded = indexListSelectedServers.includes(
          data.row.original.id
        )
        const isChecked: boolean = allChecked || isIncluded

        return (
          <Grid key={data.row.index}>
            <MaterialCheckbox
              id={`server${data.row.original.id}`}
              onClick={() => toggleServerSelection(false, data.row.original.id)}
              isChecked={isChecked}
              error={formState.errors?.servers}
              disabled={!tableData.length}
              size="medium"
            />
          </Grid>
        )
      },
    },
  ]

  useEffect(() => {
    if (openedEnvironment) {
      mountTableData(openedEnvironment)
      setValue('environment', {
        label: openedEnvironment.name,
        value: openedEnvironment.id,
        servers: [],
      })
      if (listSelectedServers && Array.isArray(listSelectedServers)) {
        handleServersLinkedToTheEnvironment(listSelectedServers)
      }
    }
  }, [
    openedEnvironment,
    listSelectedServers,
  ])

  return (
    <Fragment>
      <Text
        title={`In which servers this ${moduleName} will be added?`}
        subTitle="Select at least one server of your current environment."
      />

      <Label value="Environment" />
      <Controller
        control={control}
        defaultValue={null}
        key="environment"
        name="environment"
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[]}
            error={formState.errors?.environment}
            readOnly
            {...controllerProps}
          />
        )}
        rules={{ required: true }}
      />
      <TableWrapper
        isEmpty={!tableData?.length}
        emptyData={{
          image: EMPTY_SERVERS,
          message: Array.isArray(openedEnvironment?.servers)
            ? 'This Environment has no servers to be linked.'
            : 'No data to display.',
          smallContainer: true,
        }}
      >
        <Table<ListEnvironmentServersProps>
          columns={columns}
          data={tableData}
          hoverColor={getColor('background')}
        />
      </TableWrapper>

      {formState.errors && noServerCheckedError()}
    </Fragment>
  )
}

export default EnvironmentServerStepUtils
