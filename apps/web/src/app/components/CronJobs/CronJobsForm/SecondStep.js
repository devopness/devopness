import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'
import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

import {
  Select,
  Text
} from '../../../../components/Forms'

import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import { CheckboxRow, CheckboxFather } from 'app/components/core/MaterialCheckbox/tableCheckbox'
import Tooltip from 'app/components/core/Tooltip'

const BoxList = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`

const BoxItem = styled.span`
  width: 100%;
  color: ${getColor('white')};
  letter-spacing: 0;
`

const CircleText = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 20px;
  height: 20px;
  background-color: ${getColor('white')};
  border: 1px solid ${getColor('stroke')};
  border-radius: 50%;
  cursor: pointer;
`

const SecondStep = ({ handleChange, fieldsData, control, errors }) => {
  const [checkedRows, setCheckedRows] = useState([])

  const environmentOptions = [{
    label: 'All Servers',
    value: 'All Servers'
  }]

  const setTooltipOfText = (value) => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)
  const setCustomTooltip = (data) => (<Tooltip
    disabled={!data.length}
    styles={{
      backgroundColor: getColor('environment'),
      color: getColor('white'),
    }}
    title={customItem(data)}
  >
    <CircleText>{data.length}</CircleText>
  </Tooltip>)
  const customItem = (servers) => (<BoxList>{ servers.map(server => (<BoxItem>{server}</BoxItem>)) }</BoxList>)

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers name',
      Cell: row => <FirstCell icon={row.value.icon} value={setTooltipOfText(row.value.value)} />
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
      formsListTable
      columns={columns}
      data={[]}
      color='#786efd'
      hoverColor='#f8f9ff'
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
