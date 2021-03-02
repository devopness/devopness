import React, { useState, useEffect, useCallback, Fragment } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'
import { Cell, Column } from 'react-table'

import { useProjects } from '../../app/redux/projects'
import { useEnvironments } from '../../redux/environments'

import CellWrapper from '../../components/Table/CellWrapper'
import Table from '../../components/Table'
import MaterialCheckbox from '../../app/components/core/MaterialCheckbox'
import Tooltip from '../../components/Tooltip'
import {
  Select,
  Text,
  Label
} from '../../components/Forms'

import { getColor } from '../../helpers/theme'

import { Grid, ErrorMessage } from './styled'

interface EnvironmentStepProps {
  headerTitle: string;
  headerSubTitle: string;
  skeletonImage: any;
  disabledTable: boolean;
  disableSelect?: boolean;
}

interface EnvironmentProps {
  label?: string;
  value?: number;
  environment?: any;
  servers?: Array<number>;
}

interface EnvironmentServersProps {
  id: number;
  name: {
    value: string;
    icon: string;
  },
  actions?: any;
}

const EnvironmentStep = (props: EnvironmentStepProps) => {
  const [tableData, setTableData] = useState<EnvironmentServersProps[]>([])
  const [selectEnvironments, setSelectEnvironments] = useState<EnvironmentProps[]>([])
  const [environment, setEnvironment] = useState<EnvironmentProps | null>(null)
  const [allChecked, setAllChecked] = useState<boolean>(false)
  const [loadingTable, setLoadingTable] = useState<boolean>(false)

  const {
    setValue,
    control,
    errors,
    clearErrors,
    watch,
  } = useFormContext()

  const { openedProject } = useProjects()
  const {
    fetchEnvironmentsByProjectId,
    environments,
    resetEnvironmentData
  } = useEnvironments()

  const watchSelectEnvironment = watch('environment')

  const setTooltipInTextTable = (value: string) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>
      {value}
    </Tooltip>
  )

  const handleProjectEnvironments = useCallback(() => {
    if (openedProject.data) {
      const selectEnvironment: EnvironmentProps[] = openedProject.data.environments
        .map((environment: SdkModels.Environment) => {
          return {
            label: environment.name,
            value: environment.id,
            servers: []
          }
        })

      setSelectEnvironments(selectEnvironment)
    }
  }, [openedProject.data])

  const handleEnvironmentSelected = useCallback((environmentSelected: EnvironmentProps): void => {
    setEnvironment(environmentSelected)
    setLoadingTable(true)

    errors?.servers && clearErrors(['servers'])
  }, [errors?.servers])

  const handleServersSelected = (serversId?: Array<number>): void => {
    const newEnvironment: EnvironmentProps = {
      ...environment,
      servers: serversId
    }

    setEnvironment(newEnvironment)
    setValue('environment', newEnvironment)
  }

  const handleEnvironmentServersTable = useCallback((environments: SdkModels.Environment[], environmentSelected: EnvironmentProps): void => {
    if (environments) {
      const environmentWithLinkedServers = environments
        .find((environment: SdkModels.Environment) => {
          return environment.id === environmentSelected.value
        })

      if (environmentWithLinkedServers?.servers) {
        const environmentServers = environmentWithLinkedServers.servers.map((server: SdkModels.Server) => {
          return {
            id: server.id,
            name: {
              value: server.hostname,
              icon: 'server'
            }
          }
        })

        setTableData(environmentServers)

        const allCheckedServers: boolean = environment?.servers?.length === environmentServers.length
        setAllChecked(allCheckedServers)
      }

      setLoadingTable(false)
    }
  }, [environment?.servers, environments])

  const handleSelectCheckbox = useCallback((serverIdSelected: number, stroke: boolean): number[] => {
    errors?.servers && clearErrors(['servers'])

    const serversIdSelected: number[] = (() => {
      if (serverIdSelected !== 0 && environment?.servers) {
        const isSelected: boolean = environment.servers.includes(serverIdSelected)
        const environmentServersId: number[] = environment.servers

        return isSelected
          ? environmentServersId.filter(serverId => serverId !== serverIdSelected)
          : [...environmentServersId, serverIdSelected]
      }
      return []
    })()

    if (stroke) {
      const allTableServersId: number[] = tableData.map((environmentServer: EnvironmentServersProps) => {
        return environmentServer.id
      })
      const listServersId: number[] = !allChecked ? allTableServersId : []

      handleServersSelected(listServersId)
      setAllChecked(allChecked => (!allChecked))
    } else {
      const isAllSelected: boolean = serversIdSelected.length === tableData.length

      handleServersSelected(serversIdSelected)
      setAllChecked(isAllSelected)
    }

    return serversIdSelected
  }, [
    tableData,
    allChecked,
    environment?.servers,
    errors?.servers,
  ])

  const noServerCheckedError = useCallback((errors: Record<string, any>) => {
    if (errors?.servers && tableData.length) {
      return <ErrorMessage className='' error={errors?.servers} />
    }
  }, [errors?.servers, tableData])

  useEffect(() => {
    if (watchSelectEnvironment) {
      handleEnvironmentSelected(watchSelectEnvironment)
    }
    if (errors?.environment || errors?.servers) {
      clearErrors(['environment', 'servers'])
    }
  }, [watchSelectEnvironment])

  useEffect(() => {
    if (openedProject.data) {
      handleProjectEnvironments()
    }
  }, [openedProject.data])

  useEffect(() => {
    if (environments.data && environment) {
      handleEnvironmentServersTable(environments.data, environment)
    }
  }, [environments, environment])

  useEffect(() => {
    fetchEnvironmentsByProjectId()

    return () => {
      resetEnvironmentData()
    }
  }, [])

  const columns: Column<EnvironmentServersProps>[] = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: (data: Cell<EnvironmentServersProps>) => <CellWrapper
        iconBackgroundColor={getColor('server')}
        icon={data.value.icon}
        value={setTooltipInTextTable(data.value.value)}
      />
    },
    {
      accessor: 'actions',
      Header: () => (
        <Grid key='gridHeader' header>
          <MaterialCheckbox
            id='header'
            onClick={() => handleSelectCheckbox(0, true)}
            isChecked={allChecked}
            error={errors?.servers}
            disabled={!tableData.length}
            size='medium'
          />
        </Grid>
      ),
      Cell: (data: Cell<EnvironmentServersProps>) => (
        <Grid key={data.row.index}>
          <MaterialCheckbox
            id={`server${data.row.original.id}`}
            onClick={() => handleSelectCheckbox(data.row.original.id, false)}
            isChecked={environment?.servers?.includes(data.row.original.id) || allChecked}
            error={errors?.servers}
            disabled={!tableData.length}
            size='medium'
          />
        </Grid>
      )
    },
  ]

  return (<Fragment>
    <Text
      title={props.headerTitle}
      subTitle={props.headerSubTitle}
    />

    <Label value='Environments' />
    <Controller
      as={<Select />}
      key='environment'
      name='environment'
      options={selectEnvironments}
      defaultValue={null}
      error={errors?.environment}
      rules={{ required: true }}
      control={control}
      isDisabled={props?.disableSelect}
      blurInputOnSelect
    />

    <Table
      columns={columns}
      data={tableData}
      hoverColor={getColor('background')}
      smallContainer
      loading={loadingTable}
      emptyTableMessage={
        environment
          ? 'This Environment has no servers to be linked.'
          : 'You need to choose a environment with servers in the field above.'
      }
      skeletonImage={props.skeletonImage}
      disabledTable={props.disabledTable}
    />

    { errors && noServerCheckedError(errors)}
  </Fragment>)
}

export default EnvironmentStep
