import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import MaterialCheckbox from 'app/components/core/MaterialCheckbox'
import Tooltip from 'app/components/core/Tooltip'
import { getColor } from 'app/helpers/theme'

import { useProjects } from 'app/redux/projects'
import { useEnvironments } from 'app/redux/environments'

import {
  Select,
  Text,
  Label
} from '../../../components/Forms'

import {
  BoxList,
  BoxItem,
  CircleText,
  Grid,
  ErrorMessage
} from './styled'

const EnvironmentStep = ({ setValue, control, errors, clearError }) => {
  const [selectEnvironments, setSelectEnvironments] = useState([])
  const [rows, setRows] = useState([])
  const [environment, setEnvironment] = useState(null)
  const [allChecked, setAllChecked] = useState(false)
  const [loadingTable, setLoadingTable] = useState(false)

  const { openedProject } = useProjects()

  const {
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    openedEnvironment,
    environments
  } = useEnvironments()

  const setTooltipInTextTable = value => (<>
    <Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>
  </>)

  const setCustomTooltip = items => (<>
    <Tooltip
      styles={{
        backgroundColor: getColor('environment'),
        color: getColor('white')
      }}
      disabled={!items.value.length}
      title={setCustomItemList(items.value)}
    >
      <CircleText>{items.value.length}</CircleText>
    </Tooltip>
  </>)

  const setCustomItemList = items => (<>
    <BoxList>
      { items.map(item => (<BoxItem>{item.label}</BoxItem>)) }
    </BoxList>
  </>)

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
          icon: 'selfHosted'
        },
        environments: allEnvironmentsOfProject
          .map(({ id, name, type, servers }) => ({
            value: id,
            label: `${name}[${type}]`,
            type: type,
            servers: servers ? servers.map(({ id }) => id) : [],
          }))
          .filter(environment => environment.servers.includes(server.id))
      }))

      setRows(servers)
      setLoadingTable(false)
    }
  }

  const handleCheckbox = (checkedId, stroke) => {
    clearError('servers')

    const checkedIdServers = environment.servers?.includes(checkedId)
      ? environment.servers?.filter(id => id !== checkedId)
      : [...(environment.servers || []), checkedId]

    const setValues = (newEnvironment, allChecked) => {
      setAllChecked(allChecked)
      setEnvironment(newEnvironment)
      setValue('environment', newEnvironment)
    }

    if (stroke || (checkedIdServers.length === rows.length)) {
      let newEnvironment = {
        ...environment,
        servers: !allChecked ? rows.map(row => row.id) : []
      }

      setValues(newEnvironment, !allChecked)
    } else {
      let newEnvironment = {
        ...environment,
        servers: checkedIdServers
      }

      setValues(newEnvironment, false)
    }

    return checkedIdServers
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
      accessor: 'environments',
      Header: 'Environments',
      Cell: data => setCustomTooltip(data)
    },
    {
      accessor: 'actions',
      Header: data => <>
        <Grid key='0' header>
          <MaterialCheckbox
            key='0'
            control={control}
            onChange={() => handleCheckbox(null, true)}
            isChecked={allChecked}
            stroke
            error={errors?.servers}
          />
        </Grid>
      </>,
      Cell: data => (
        <Grid key={data.row.original.id}>
          <MaterialCheckbox
            key={data.row.original.id}
            control={control}
            onChange={() => handleCheckbox(data.row.original.id, false)}
            isChecked={environment && environment.servers && environment.servers.includes(data.row.original.id)}
            error={errors?.servers}
          />
        </Grid>
      )
    },
  ]

  return (<>
    <Text
      title='Choose the servers you want to run this Cron Job'
      subTitle='Select at least one server of your environments for the sync of that cron.'
    />

    <Label value='Environments' />
    <Controller
      as={<Select />}
      name='environment'
      options={selectEnvironments}
      placeholder='Select a Environment'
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
      color={errors?.servers ? getColor('failed50') : '#786efd'}
      hoverColor='#f8f9ff'
      formsListTable
      loading={loadingTable}
      emptyTableMessage={environment && `This Environment has no servers to be linked.`}
    />
    {Boolean(errors?.servers) && <ErrorMessage error={errors?.servers} name='servers' />}
  </>)
}

EnvironmentStep.defaultProps = {
  setValue: () => {},
  control: () => {},
  errors: null,
  clearError: () => {},
}

EnvironmentStep.propTypes = {
  setValue: PropTypes.func,
  control: PropTypes.func,
  errors: PropTypes.any,
  clearError: PropTypes.func,
}

export default EnvironmentStep
