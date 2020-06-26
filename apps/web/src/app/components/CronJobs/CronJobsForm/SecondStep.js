import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import { CheckboxRow, CheckboxFather } from 'app/components/core/MaterialCheckbox/tableCheckbox'
import Tooltip from 'app/components/core/Tooltip'
import { getColor } from 'app/helpers/theme'
import {
  Select,
  Text
} from '../../../../components/Forms'

import {
  BoxList,
  BoxItem,
  CircleText
} from './styled'

const SecondStep = ({ handleChange, fieldsData, control, errors }) => {
  const [checkedRows, setCheckedRows] = useState([])

  const setTooltipOfText = (value) => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)

  const setCustomTooltip = (data) => (<>
    <Tooltip
      styles={{ backgroundColor: getColor('environment'), color: getColor('white') }}
      disabled={!data.length}
      title={customItem(data)}
    >
      <CircleText>{data.length}</CircleText>
    </Tooltip>
  </>)

  const customItem = (servers) => (<>
    <BoxList>
      { servers.map(server => (<BoxItem>{server}</BoxItem>)) }
    </BoxList>
  </>)

  const environmentOptions = [{
    label: 'All Servers',
    value: 'All Servers'
  }]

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
      Header: data => <CheckboxFather data={data} selected={checkedRows} setSelected={setCheckedRows} />,
      Cell: data => <CheckboxRow data={data} selected={checkedRows} setSelected={setCheckedRows} />
    },
  ]

  const rows = [
    {
      name: { value: 'Maquina 1', icon: 'aws' },
      environments: ['env [test]']
    }, {
      name: { value: 'Maquina 2', icon: 'selfHosted' },
      environments: ['env [test]', 'env [test]', 'env [test]']
    }, {
      name: { value: 'Maquina 3', icon: 'digitalOcean' },
      environments: ['env [test]']
    }, {
      name: { value: 'Maquina 4', icon: 'selfHosted' },
      environments: ['env [test]', 'env [test]', 'env [test]']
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
      options={environmentOptions}
      control={control}
      defaultValue={fieldsData.environment}
      error={errors?.environment}
      rules={{ required: true }}
      onChange={handleChange('environment', 'select')}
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

SecondStep.propTypes = {
  handleChange: PropTypes.any,
  control: PropTypes.any,
  errors: PropTypes.any,
  fieldsData: PropTypes.any,
}

export default SecondStep
