import React, { useState, useEffect, useCallback, Fragment } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'
import { Cell, Column } from 'react-table'

import CellWrapper from 'src/components/Table/CellWrapper'
import Table from 'src/components/Table'
import MaterialCheckbox from 'src/app/components/core/MaterialCheckbox'
import Tooltip from 'src/components/Tooltip'
import { Label, Select, Text } from 'src/components/Forms'

import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { Grid, ErrorMessage } from './styled'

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

const EnvironmentServerStepUtils = (props: EnvironmentServerStepUtilsProps) => {
  const [tableData, setTableData] = useState<ListEnvironmentServersProps[]>([])
  const [indexListSelectedServers, setIndexListSelectedServers] = useState<
    number[]
  >([])
  const [allChecked, setAllChecked] = useState<boolean>(false)

  const { setValue, control, formState, clearErrors } = useFormContext()

  const handleSetEnvironmentServersData = (
    newIndexListSelectedServers: number[]
  ) => {
    setIndexListSelectedServers(newIndexListSelectedServers)
    if (props.openedEnvironment !== null) {
      setValue('environment', {
        label: props.openedEnvironment.name,
        value: props.openedEnvironment.id,
        servers: newIndexListSelectedServers,
      })
    }
  }

  const handleSelectedServer = (
    selectAllServers: boolean,
    serverId?: number
  ): void => {
    if (formState.errors?.environment || formState.errors?.servers) {
      clearErrors(['environment', 'servers'])
    }

    const environmentServers: SdkModels.ServerRelation[] | undefined =
      props.openedEnvironment?.servers

    if (Array.isArray(environmentServers) && environmentServers.length) {
      const indexListEnvironmentServers: number[] = environmentServers.map(
        ({ id }) => id
      )

      if (selectAllServers) {
        setAllChecked((allChecked) => {
          const newEnvironmentServersData = allChecked
            ? []
            : indexListEnvironmentServers
          handleSetEnvironmentServersData(newEnvironmentServersData)

          return !allChecked
        })
      } else if (serverId) {
        const isIncluded = indexListSelectedServers.includes(serverId)
        let indexListSelectedServersCurrent: number[] = []

        if (isIncluded) {
          const removeIndexServer = indexListSelectedServers.filter(
            (indexServer) => {
              return indexServer !== serverId
            }
          )
          indexListSelectedServersCurrent = removeIndexServer
        } else {
          indexListSelectedServersCurrent = [
            ...indexListSelectedServers,
            serverId,
          ]
        }

        handleSetEnvironmentServersData(indexListSelectedServersCurrent)

        const isAllSelected =
          indexListSelectedServersCurrent.length ===
          indexListEnvironmentServers.length
        setAllChecked(isAllSelected)
      }
    }
  }

  const handleTableData = (environment: SdkModels.Environment): void => {
    if (Array.isArray(environment.servers)) {
      const environmentServers = environment.servers
        .filter((server: SdkModels.Server) => {
          return server.status === SdkModels.ActionStatus.Completed
        })
        .map((server: SdkModels.Server) => ({
          id: server.id,
          name: server.hostname,
        }))

      setTableData(environmentServers)
      setValue('environment', {
        label: environment.name,
        value: environment.id,
        servers: [],
      })
    }
  }

  const noServerCheckedError = useCallback(() => {
    if (formState.errors?.servers && tableData.length) {
      return <ErrorMessage className="" error={formState.errors?.servers} />
    }
  }, [formState.errors, tableData])

  const setTooltipInTextTable = (value: string) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>
      {value}
    </Tooltip>
  )

  const columns: Column<ListEnvironmentServersProps>[] = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: (data: Cell<ListEnvironmentServersProps>) => (
        <CellWrapper
          iconBackgroundColor={getColor('server')}
          icon="server"
          value={setTooltipInTextTable(data.row.original.name)}
        />
      ),
    },
    {
      accessor: 'actions',
      Header: () => (
        <Grid key="gridHeader" header>
          <MaterialCheckbox
            id="header"
            onClick={() => handleSelectedServer(true)}
            isChecked={allChecked}
            error={formState.errors?.servers}
            disabled={!tableData.length}
            size="medium"
          />
        </Grid>
      ),
      Cell: (data: Cell<ListEnvironmentServersProps>) => {
        const isChecked: boolean =
          allChecked || indexListSelectedServers.includes(data.row.original.id)
        return (
          <Grid key={data.row.index}>
            <MaterialCheckbox
              id={`server${data.row.original.id}`}
              onClick={() => handleSelectedServer(false, data.row.original.id)}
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
    if (props.openedEnvironment) {
      handleTableData(props.openedEnvironment)

      if (Array.isArray(props.listSelectedServers)) {
        handleSetEnvironmentServersData(props.listSelectedServers)
      }
    }
  }, [props.openedEnvironment, props.listSelectedServers])

  return (
    <Fragment>
      <Text
        title={`In which servers this ${props.moduleName} will be added?`}
        subTitle="Select at least one server of your current environment"
      />

      <Label value="Environment" />
      <Controller
        control={control}
        defaultValue={null}
        key="environment"
        name="environment"
        render={({ ref, ...controllerProps }) => (
          <Select
            inputRef={ref}
            options={[]}
            error={formState.errors?.environment}
            readOnly
            {...controllerProps}
          />
        )}
        rules={{ required: true }}
      />
      <Table<ListEnvironmentServersProps>
        columns={columns}
        data={tableData}
        hoverColor={getColor('background')}
        smallContainer
        emptyTableMessage={
          Array.isArray(props.openedEnvironment?.servers)
            ? 'This Environment has no servers to be linked.'
            : 'No data to display.'
        }
        skeletonImage={EMPTY_SERVERS}
        disabledTable={tableData.length === 0}
      />

      {formState.errors && noServerCheckedError()}
    </Fragment>
  )
}

export default EnvironmentServerStepUtils
