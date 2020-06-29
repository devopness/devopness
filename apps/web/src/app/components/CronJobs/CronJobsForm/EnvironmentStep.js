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
  Text
} from '../../../../components/Forms'

import {
  BoxList,
  BoxItem,
  CircleText,
  Grid
} from './styled'

const EnvironmentStep = ({ handleFieldChange, fieldsData, control, errors }) => {
  const [selectEnvironments, setSelectEnvironments] = useState([])
  const [environment, setEnvironment] = useState()
  const [rows, setRows] = useState([])
  const [allChecked, setAllChecked] = useState(false)

  const { openedProject } = useProjects()

  const {
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    openedEnvironment,
    environments
  } = useEnvironments()

  const setTooltipOfText = (value) => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)

  const setCustomTooltip = (data) => {
    return (<Tooltip
      styles={{
        backgroundColor: getColor('environment'),
        color: getColor('white')
      }}
      disabled={!data.value.length}
      title={handleCustomItemList(data.value)}
    >
      <CircleText>{data.value.length}</CircleText>
    </Tooltip>)
  }

  const handleCustomItemList = (items) => (<BoxList>
    { items.map(item => (<BoxItem>{item.label}</BoxItem>)) }
  </BoxList>)

  const handleChange = (option) => {
    fetchEnvironmentsById(option.value)
    setEnvironment(option)

    return option
  }

  const handleCheckboxFather = () => {
    const newServers = rows.map(row => ({
      ...row,
      checked: !allChecked
    }))

    setRows(newServers)
    setEnvironment({
      ...environment,
      servers: newServers
    })
  }

  const handleCheckboxRow = (rowChanged) => {
    const serversChecked = rows.map(row => {
      if (rowChanged.original.id === row.id) {
        return {
          ...row,
          checked: !rowChanged.original.checked
        }
      }

      return row
    })

    setRows(serversChecked)
    setEnvironment({
      ...environment,
      servers: serversChecked.filter(server => server.checked)
    })
  }

  const getServerLinkedEnvironment = (serverId, environments) => {
    if (environments) {
      const environmentsData = environments
        .map(env => ({
          value: env.id,
          label: `${env.name}[${env.type}]`,
          type: env.type,
          servers: env.servers.map(server => (server.id)),
        }))
        .filter(env => env.servers.includes(serverId))

      return environmentsData
    }
  }

  const handleTableRows = (projectServers, openedEnvironmentData, environments) => {
    if (projectServers && openedEnvironmentData && environments) {
      const servers = projectServers.map(server => ({
        id: server.id,
        name: { value: server.hostname, icon: 'aws' },
        environments: getServerLinkedEnvironment(server.id, environments),
        checked: false,
      }))

      setRows(servers)
    }
  }

  useEffect(() => {
    if (rows.map(row => (row.checked)).indexOf(false) !== -1) {
      setAllChecked(false)
    } else {
      setAllChecked(true)
    }

    handleFieldChange('environments', environment)
  }, [rows])

  useEffect(() => {
    handleTableRows(openedProject.servers, openedEnvironment.data, environments.data)

    if (openedProject.environments) {
      const selectEnvironment = openedProject.environments.map(({ id, name }) => ({
        label: name,
        value: id,
        servers: []
      }))

      setSelectEnvironments(selectEnvironment)
    }
  }, [
    openedProject.environments,
    openedProject.servers,
    openedEnvironment.data,
    environments.data
  ])

  useEffect(() => {
    fetchEnvironmentsByProjectId()
    return () => {
      setSelectEnvironments([])
      setEnvironment(null)
      setRows([])
      setAllChecked(false)
    }
  }, [])

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: row => <FirstCell color={getColor('server')} icon={row.value.icon} value={setTooltipOfText(row.value.value)} />
    },
    {
      accessor: 'environments',
      Header: 'Environments',
      Cell: data => setCustomTooltip(data)
    },
    {
      accessor: 'actions',
      Header: data => <>
        <Grid header>
          <MaterialCheckbox
            onClick={() => handleCheckboxFather(data)}
            isChecked={allChecked}
            stroke
          />
        </Grid>
      </>,
      Cell: data => (
        <Grid>
          <MaterialCheckbox
            key={data.row.id}
            onClick={() => handleCheckboxRow(data.row)}
            isChecked={data.row.original.checked}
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
      onChange={([option]) => handleChange(option)}

      defaultValue={environment}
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
      buttons
    />
  </>)
}

EnvironmentStep.propTypes = {
  handleFieldChange: PropTypes.any,
  control: PropTypes.any,
  errors: PropTypes.any,
  fieldsData: PropTypes.any,
}

export default EnvironmentStep
