import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import { useProjects } from 'app/redux/projects'
import { useEnvironments } from 'app/redux/environments'

import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import MaterialCheckbox from 'app/components/core/MaterialCheckbox'
import Tooltip from 'app/components/core/Tooltip'
import {
  Select,
  Text,
  Label
} from '../../components/Forms'

import { getColor } from 'app/helpers/theme'

import { Grid, ErrorMessage } from './styled'

const EnvironmentStep = ({ useFormContext, headerTitle, headerSubTitle, skeletonImage, disabledTable }) => {
  const [selectEnvironments, setSelectEnvironments] = useState([])
  const [rows, setRows] = useState([])
  const [environment, setEnvironment] = useState(null)
  const [allChecked, setAllChecked] = useState(false)
  const [loadingTable, setLoadingTable] = useState(false)

  const {
    setValue,
    control,
    errors,
    clearError,
  } = useFormContext()

  const { openedProject } = useProjects()

  const {
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    openedEnvironment,
    environments
  } = useEnvironments()

  const setTooltipInTextTable = value => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)

  const handleChangeOption = option => {
    setAllChecked(false)
    setEnvironment(null)

    setEnvironment(option)
    fetchEnvironmentsById(option.value)
    setLoadingTable(true)

    clearError('servers')
  }

  const handleTableRows = (listData, environmentSelected) => {
    const {
      allServersOfProject,
      openedEnvironmentData,
      allEnvironmentsOfProject
    } = listData

    const [environments] = allEnvironmentsOfProject.filter(environment => (environment.id === environmentSelected.value))

    if (allServersOfProject && openedEnvironmentData && allEnvironmentsOfProject) {
      const servers = environments.servers.map(server => ({
        id: server.id,
        name: {
          value: server.hostname,
          icon: 'server'
        }
      }))

      setRows(servers)
      setLoadingTable(false)
    }
  }

  const handleCheckbox = (checkedId, stroke) => {
    clearError('servers')

    const checkedIdServers = (() => {
      if (checkedId !== null) {
        return environment.servers?.includes(checkedId)
          ? environment.servers?.filter(id => id !== checkedId)
          : [...(environment.servers || []), checkedId]
      } else {
        return []
      }
    })()

    const setEnvironmentValues = (allChecked) => {
      setAllChecked(allChecked)

      const newEnvironment = {
        ...environment,
        servers: allChecked ? rows.map(row => row.id) : checkedIdServers
      }

      setEnvironment(newEnvironment)
      setValue('environment', newEnvironment)
    }

    if (stroke) {
      setEnvironmentValues(!allChecked)
    } else {
      setEnvironmentValues((checkedIdServers.length === rows.length))
    }

    return checkedIdServers
  }

  const noServerCheckedError = (errors) => {
    if (errors?.servers && rows.length) {
      return <ErrorMessage error={errors?.servers} name='servers' />
    }
  }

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
      const selectEnvironment = openedProject.environments.map(({ id, name }) => ({
        label: name,
        value: id,
        servers: []
      }))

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
      Cell: row => <FirstCell color={getColor('server')} icon={row.value.icon} value={setTooltipInTextTable(row.value.value)} />
    },
    {
      accessor: 'actions',
      Header: data => (
        <Grid key={'gridHeader'} header>
          <MaterialCheckbox
            id='header'
            onClick={() => handleCheckbox(null, true)}
            isChecked={allChecked}
            error={errors?.servers}
            disabled={!rows.length}
            stroke
          />
        </Grid>
      ),
      Cell: data => (
        <Grid key={data.row.index}>
          <MaterialCheckbox
            id={data.row.original.id}
            onClick={() => handleCheckbox(data.row.original.id, false)}
            isChecked={environment && environment.servers && environment.servers.includes(data.row.original.id)}
            error={errors?.servers}
          />
        </Grid>
      )
    },
  ]

  return (<>
    <Text
      title={headerTitle}
      subTitle={headerSubTitle}
    />

    <Label value='Environments' />
    <Controller
      as={<Select />}
      key='environment'
      name='environment'
      options={selectEnvironments}
      onChange={([selected]) => {
        handleChangeOption(selected)
        return selected
      }}

      error={errors?.environment}
      rules={{ required: true }}
      control={control}
    />

    <ListTable
      columns={columns}
      data={rows}
      color={(environment && !rows.length) ? getColor('failed50') : '#786efd'}
      hoverColor='#f8f9ff'
      formsListTable
      loading={loadingTable}
      emptyTableMessage={
        environment
          ? 'This Environment has no servers to be linked.'
          : 'You need to choose a environment with servers in the field above.'
      }
      skeletonImage={skeletonImage}
      disabledTable={disabledTable}
    />

    { errors && noServerCheckedError(errors) }
  </>)
}

EnvironmentStep.propTypes = {
  useFormContext: PropTypes.any,
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
  skeletonImage: PropTypes.string,
  disabledTable: PropTypes.bool,
}

export default EnvironmentStep
