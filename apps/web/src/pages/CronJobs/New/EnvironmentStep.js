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

import { Select, Text } from '../../../components/Forms'

import {
  BoxList,
  BoxItem,
  CircleText,
  Grid
} from './styled'

const EnvironmentStep = ({ setValue, control, errors, clearError }) => {
  const [selectEnvironments, setSelectEnvironments] = useState([])
  const [rows, setRows] = useState([])
  const [environment, setEnvironment] = useState(null)
  const [allChecked, setAllChecked] = useState(false)
  const [loading, setLoading] = useState(false)

  const { openedProject } = useProjects()

  const {
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    openedEnvironment,
    environments
  } = useEnvironments()

  const handleChangeOption = option => {
    setEnvironment(option)
    fetchEnvironmentsById(option.value)
    setLoading(true)
  }

  const handleTableRows = (projectServers, openedEnvironmentData, environments) => {
    if (projectServers && openedEnvironmentData && environments) {
      const servers = projectServers.map(({ id, hostname }) => ({
        id: id,
        name: {
          value: hostname,
          icon: 'aws'
        },
        environments: getOnlyServerLinkedEnvironments(id, environments),
        checked: false,
      }))

      setRows(servers)
      setLoading(false)
    }
  }

  const getOnlyServerLinkedEnvironments = (serverId, environments) => {
    if (environments) {
      return environments
        .map(({ id, name, type, servers }) => ({
          value: id,
          label: `${name}[${type}]`,
          type: type,
          servers: servers ? servers.map(({ id }) => id) : [],
        }))
        .filter(environment => environment.servers.includes(serverId))
    }
  }

  const setTooltipInTextTable = value => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)

  const setCustomTooltip = items => (<Tooltip
    styles={{
      backgroundColor: getColor('environment'),
      color: getColor('white')
    }}
    disabled={!items.value.length}
    title={setCustomItemList(items.value)}
  >
    <CircleText>{items.value.length}</CircleText>
  </Tooltip>)

  const setCustomItemList = items => (<BoxList>
    {
      items.map(item => (<BoxItem>{item.label}</BoxItem>))
    }
  </BoxList>)

  const handleCheckbox = (checkedId, stroke) => {
    clearError('environment')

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

    clearError('servers')

    return checkedIdServers
  }

  const clearState = () => {
    clearError('servers')

    setAllChecked(false)
    setRows([])
    setSelectEnvironments([])
    setEnvironment(null)
  }

  useEffect(() => {
    if (rows.map(row => (row.checked)).indexOf(false) !== -1) {
      setAllChecked(false)
    } else {
      setAllChecked(true)
    }

    setValue('environment', environment)
  }, [rows])

  useEffect(() => {
    handleTableRows(openedProject.servers, openedEnvironment.data, environments.data)
  }, [
    openedProject.servers,
    openedEnvironment.data,
    environments.data
  ])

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
    clearState()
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

    <Controller
      as={<Select />}
      name='environment'
      label='Environments'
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
      color='#786efd'
      hoverColor='#f8f9ff'
      formsListTable
      loading={loading}
    />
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
