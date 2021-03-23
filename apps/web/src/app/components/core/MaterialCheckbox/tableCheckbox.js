import React from 'react'
import PropTypes from 'prop-types'

import { Grid } from './styled'
import MaterialCheckbox from './index'

export const CheckboxFather = ({
  data,
  selected,
  setSelected,
  stroke = false,
}) => {
  const checkboxFatherSelected = (list) => {
    if (list.every((e) => selected.includes(e.id))) return true
    return false
  }

  const checkboxFatherHandler = (list) => {
    if (list.every((e) => selected.includes(e.id))) {
      setSelected([])
      return
    }
    const selectedClone = []
    list.forEach((e) => selectedClone.push(e.id))
    setSelected(selectedClone)
  }

  return (
    <Grid header>
      <MaterialCheckbox
        stroke={stroke}
        onClick={() => checkboxFatherHandler(data.rows)}
        isChecked={checkboxFatherSelected(data.rows)}
      />
    </Grid>
  )
}

export const CheckboxRow = ({ data, selected, setSelected }) => {
  const checkboxSelected = (id) => {
    if (selected.find(e => e === id)) return true
    return false
  }

  const checkboxRowHandler = (id) => {
    const selectedClone = [...selected]

    if (selected.find(e => e === id)) {
      const index = selected.findIndex(e => e === id)
      selectedClone.splice(index, 1)
      setSelected(selectedClone)
      return
    }
    selectedClone.push(id)
    setSelected(selectedClone)
  }

  return (
    <Grid>
      <MaterialCheckbox
        onClick={() => checkboxRowHandler(data.row.id)}
        isChecked={checkboxSelected(data.row.id)}
      />
    </Grid>
  )
}

CheckboxFather.propTypes = {
  data: PropTypes.object,
  selected: PropTypes.array,
  setSelected: PropTypes.func,
  stroke: PropTypes.bool,
}

CheckboxRow.propTypes = {
  data: PropTypes.object,
  selected: PropTypes.array,
  setSelected: PropTypes.func,
}
