import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import MaterialCheckbox from 'app/components/core/MaterialCheckbox'
import Tooltip from 'app/components/core/Tooltip'
import { getColor } from 'app/helpers/theme'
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
  const [environments, setEnvironments] = useState(fieldsData.environments)
  const [rows, setRows] = useState([])
  const [allChecked, setAllChecked] = useState(false)
  const environmentOptions = [
    {
      label: 'Env 01',
      value: 1,
      servers: [
        {
          name: { value: 'Maquina 1', icon: 'aws' },
          environments: ['env [test]'],
          checked: false,
          id: 0,
        }, {
          name: { value: 'Maquina 2', icon: 'selfHosted' },
          environments: ['env [test]', 'env [test]', 'env [test]'],
          checked: false,
          id: 1,
        }, {
          name: { value: 'Maquina 3', icon: 'digitalOcean' },
          environments: ['env [test]'],
          checked: false,
          id: 2,
        }, {
          name: { value: 'Maquina 4', icon: 'selfHosted' },
          environments: ['env [test]', 'env [test]', 'env [test]'],
          checked: false,
          id: 3,
        },
      ]
    },
    {
      label: 'Env 02',
      value: 2,
      servers: [
        {
          name: { value: 'Maquina 4', icon: 'digitalOcean' },
          environments: ['env [test]'],
          checked: false,
          id: 4,
        }, {
          name: { value: 'Maquina 5', icon: 'selfHosted' },
          environments: ['env [test]', 'env [test]', 'env [test]'],
          checked: false,
          id: 5,
        },
      ]
    }
  ]

  const setTooltipOfText = (value) => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)

  const setCustomTooltip = (data) => (<Tooltip
    styles={{ backgroundColor: getColor('environment'), color: getColor('white') }}
    disabled={!data.length}
    title={handleCustomItemList(data)}
  >
    <CircleText>{data.length}</CircleText>
  </Tooltip>)

  const handleCustomItemList = (servers) => (<BoxList>{ servers.map(server => (<BoxItem>{server}</BoxItem>)) }</BoxList>)

  const handleCheckboxFather = () => {
    const newRows = rows.map(row => ({
      ...row,
      checked: !allChecked
    }))

    setRows(newRows)
    setEnvironments({
      ...environments,
      servers: newRows
    })
  }

  const handleCheckboxRow = (rowChanged) => {
    const newRows = rows.map(row => {
      if (rowChanged.original.id === row.id) {
        return {
          ...row,
          checked: !rowChanged.original.checked
        }
      }

      return row
    })

    setRows(newRows)
    setEnvironments({
      ...environments,
      servers: newRows
    })
  }
  const handleChange = (option) => {
    setEnvironments(option)
    setRows(option.servers)
    return option
  }

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: row => <FirstCell color={getColor('server')} icon={row.value.icon} value={setTooltipOfText(row.value.value)} />
    },
    {
      accessor: 'environments',
      Header: 'Environments',
      Cell: data => setCustomTooltip(data.value)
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

  useEffect(() => {
    if (rows.map(row => (row.checked)).indexOf(false) !== -1) {
      setAllChecked(false)
    } else {
      setAllChecked(true)
    }

    handleFieldChange('environments', environments)
  }, [rows])

  return (<>
    <Text
      title='Choose the servers you want to run this Cron Job'
      subTitle='Select at least one server of your environments for the sync of that cron.'
    />

    <Controller
      as={<Select />}
      name='environment'
      label='Environments'
      options={environmentOptions}
      placeholder='Select a Environment'
      onChange={([option]) => handleChange(option)}

      defaultValue={fieldsData.environments}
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
