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

const EnvironmentStep = ({ setValue, control, errors }) => {
  const [allChecked, setAllChecked] = useState(false)
  const [rows, setRows] = useState([])
  const [selectEnvironments, setSelectEnvironments] = useState([])
  const [environment, setEnvironment] = useState(null)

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
    return option
  }

  const handleCheckboxHeader = () => {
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
    }
  }

  const getOnlyServerLinkedEnvironments = (serverId, environments) => {
    if (environments) {
      return environments
        .map(environment => ({
          value: environment.id,
          label: `${environment.name}[${environment.type}]`,
          type: environment.type,
          servers: environment.servers
            ? environment.servers.map(({ id }) => id)
            : [],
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
        <Grid header>
          <MaterialCheckbox
            onClick={() => handleCheckboxHeader(data)}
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
      options={selectEnvironments || []}
      placeholder='Select a Environment'
      onChange={([option]) => handleChangeOption(option)}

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

EnvironmentStep.defaultProps = {
  setValue: () => {},
  control: () => {},
  errors: null,
}

EnvironmentStep.propTypes = {
  setValue: PropTypes.func,
  control: PropTypes.func,
  errors: PropTypes.any,
}

export default EnvironmentStep
