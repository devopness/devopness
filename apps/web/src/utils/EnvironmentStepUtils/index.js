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
} from '../../components/Forms'

import {
  BoxList,
  BoxItem,
  CircleText,
  Grid,
  ErrorMessage
} from './styled'

const EnvironmentStep = ({ useFormContext, headerTitle, headerSubTitle }) => {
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
    triggerValidation
  } = useFormContext()

  const { openedProject } = useProjects()

  const {
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    openedEnvironment,
    environments
  } = useEnvironments()

  const setTooltipInTextTable = value => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)

  const setCustomTooltip = items => (<>
    <Tooltip
      key={items.row.original.id}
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
      { items.map((item, index) => (<BoxItem key={index}>{item.label}</BoxItem>)) }
    </BoxList>
  </>)

  const verifyValidationEnvironment = async () => {
    const isValid = await triggerValidation('environment')
    return isValid
  }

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

    const checkedIdServers = (() => {
      if (checkedId !== null) {
        return environment.servers?.includes(checkedId)
          ? environment.servers?.filter(id => id !== checkedId)
          : [...(environment.servers || []), checkedId]
      } else {
        return []
      }
    })()

    const setValues = (allChecked) => {
      setAllChecked(allChecked)

      const newEnvironment = {
        ...environment,
        servers: allChecked ? rows.map(row => row.id) : checkedIdServers
      }

      setEnvironment(newEnvironment)
      setValue('environment', newEnvironment)
    }

    if (stroke) {
      setValues(!allChecked)
    } else {
      setValues((checkedIdServers.length === rows.length))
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
    if (environment) {
      verifyValidationEnvironment()
    }
  }, [rows])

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
      placeholder='Select a Environment'
      onChange={([selected]) => {
        handleChangeOption(selected)
        return selected
      }}

      error={(() => {
        if ((errors?.environment?.type && errors?.environment?.type === 'servers')) {
          return {
            ...errors?.environment,
            message: 'A environment must have at least one server checked.',
          }
        } else if (errors?.environment) {
          return errors?.environment
        }
      })()}

      rules={{
        required: true,
        validate: {
          servers: _ => (rows.length > 0)
        }
      }}
      control={control}
    />

    <ListTable
      columns={columns}
      data={rows}
      color={(environment && !rows.length) ? getColor('failed50') : '#786efd'}
      hoverColor='#f8f9ff'
      formsListTable
      loading={loadingTable}
      emptyTableMessage={environment && `This Environment has no servers to be linked.`}
      tableModule='servers'
    />

    { errors && noServerCheckedError(errors) }
  </>)
}

EnvironmentStep.propTypes = {
  useFormContext: PropTypes.any,
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default EnvironmentStep
