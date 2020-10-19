import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller } from 'react-hook-form'

import { useProjects } from '../../app/redux/projects'
import { useEnvironments } from '../../app/redux/environments'

import FirstCell from '../../app/components/core/ListTable/FirstCell'
import ListTable from '../../app/components/core/ListTable'
import MaterialCheckbox from '../../app/components/core/MaterialCheckbox'
import Tooltip from '../../app/components/core/Tooltip'
import {
  Select,
  Text,
  Label
} from '../../components/Forms'

import { getColor } from '../../app/helpers/theme'

import { Grid, ErrorMessage } from './styled'

type EnvironmentStepProps = {
  useFormContext: any;
  headerTitle: string;
  headerSubTitle: string;
  skeletonImage: any;
  disabledTable: boolean;
}

type EnvironmentProps = {
  label?: string;
  value?: number;
  environment?: any;
  servers?: Array<number>;
}

type EnvironmentTableDataProps = {
  id: number;
  name: {
    value: string;
    icon: string;
  }
}

const EnvironmentStep = (props: EnvironmentStepProps) => {
  const [selectEnvironments, setSelectEnvironments] = useState<EnvironmentProps[]>([])
  const [environment, setEnvironment] = useState<EnvironmentProps | null>(null)
  const [tableData, setTableData] = useState<EnvironmentTableDataProps[]>([])
  const [allChecked, setAllChecked] = useState<boolean>(false)
  const [loadingTable, setLoadingTable] = useState<boolean>(false)

  const {
    setValue,
    control,
    errors,
    clearErrors,
    watch
  } = props.useFormContext()

  const { openedProject } = useProjects()

  const {
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    openedEnvironment,
    environments
  } = useEnvironments()

  const watchSelectEnvironment = watch('environment')

  const setTooltipInTextTable = (value: string) => (<Tooltip
    styles={{}}
    disabled={false}
    simpleText
    title={value}
    onlyWithEllipsisPoints
  >
    {value}
  </Tooltip>)

  const handleChangeOption = (option: EnvironmentProps) => {
    setAllChecked(false)
    setEnvironment(null)

    setEnvironment(option)
    fetchEnvironmentsById(option.value)
    setLoadingTable(true)

    clearErrors(['servers'])
  }

  const handleTableRows = (listData: any, environmentSelected: EnvironmentProps): void => {
    const {
      allServersOfProject,
      openedEnvironmentData,
      allEnvironmentsOfProject
    } = listData

    const foundEnvironment = allEnvironmentsOfProject
      .find((environment: SdkModels.Environment) => {
        return environment.id === environmentSelected.value
      })

    if (allServersOfProject && openedEnvironmentData && allEnvironmentsOfProject) {
      const servers = foundEnvironment.servers.map((server: SdkModels.Server) => {
        return {
          id: server.id,
          name: {
            value: server.hostname,
            icon: 'server'
          }
        }
      })

      setTableData(servers)
      setLoadingTable(false)
    }
  }

  const handleListCheckedServers = (checkedIdServers?: Array<number>): void => {
    const newEnvironment: EnvironmentProps = {
      ...environment,
      servers: checkedIdServers
    }

    setEnvironment(newEnvironment)
    setValue('environment', newEnvironment)
  }

  const handleCheckbox = (checkedServerId: number, stroke: boolean): number[] => {
    clearErrors(['servers'])

    const listCheckedServerId = (() => {
      if (checkedServerId !== 0 && environment?.servers) {
        const isChecked: boolean = environment.servers.includes(checkedServerId)
        const environmentListServersId: number[] = environment.servers

        return isChecked
          ? environmentListServersId.filter(serverId => serverId !== checkedServerId)
          : [...environmentListServersId, checkedServerId]
      }
      return []
    })()

    if (stroke) {
      const allTableServersId: number[] = tableData.map(row => row.id)
      const listServersId: number[] = !allChecked ? allTableServersId : []

      handleListCheckedServers(listServersId)
      setAllChecked(!allChecked)
    } else {
      const isAllChecked = listCheckedServerId.length === tableData.length

      handleListCheckedServers(listCheckedServerId)
      setAllChecked(isAllChecked)
    }

    return listCheckedServerId
  }

  const noServerCheckedError = (errors: Record<string, any>) => {
    if (errors?.servers && tableData.length) {
      return <ErrorMessage className={''} error={errors?.servers} name='servers' />
    }
  }

  useEffect(() => {
    if (watchSelectEnvironment) {
      handleChangeOption(watchSelectEnvironment)
    }
  }, [watchSelectEnvironment])

  useEffect(() => {
    if (openedEnvironment.data && environment) {
      const projectData = {
        allServersOfProject: openedProject.servers,
        openedEnvironmentData: openedEnvironment.data,
        allEnvironmentsOfProject: environments.data
      }

      handleTableRows(projectData, environment)
    }
  }, [openedEnvironment.data, environment])

  useEffect(() => {
    if (openedProject.environments) {
      const selectEnvironment: EnvironmentProps[] = openedProject.environments
        .map((environment: SdkModels.Environment) => {
          return {
            label: environment.name,
            value: environment.id,
            servers: []
          }
        })

      setSelectEnvironments(selectEnvironment)
    }
  }, [openedProject.environments])

  useEffect(() => {
    fetchEnvironmentsByProjectId()
  }, [])

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: (data: any) => <FirstCell
        color={getColor('server')}
        icon={data.value.icon}
        value={setTooltipInTextTable(data.value.value)}
      />
    },
    {
      accessor: 'actions',
      Header: () => (
        <Grid key={'gridHeader'} header>
          <MaterialCheckbox
            id='header'
            onClick={() => handleCheckbox(0, true)}
            isChecked={allChecked}
            error={errors?.servers}
            disabled={!tableData.length}
            size='medium'
            stroke
          />
        </Grid>
      ),
      Cell: (data: any) => (
        <Grid key={data.row.index}>
          <MaterialCheckbox
            id={data.row.original.id}
            onClick={() => handleCheckbox(data.row.original.id, false)}
            isChecked={environment?.servers?.includes(data.row.original.id) || false}
            error={errors?.servers}
            disabled={!tableData.length}
            size='medium'
            stroke={false}
          />
        </Grid>
      )
    },
  ]

  return (<>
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
      blurInputOnSelect
    />

    <ListTable
      columns={columns}
      data={tableData}
      color={(environment && !tableData.length) ? getColor('failed50') : '#786efd'}
      hoverColor='#f8f9ff'
      formsListTable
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
  </>)
}

export default EnvironmentStep
