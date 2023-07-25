/**
 * The components defined in this file are made just for demonstrative purposes
 * and consumed by Table.stories.tsx
 */

import React from 'react'

import PropTypes from 'prop-types'

import MaterialCheckbox from '../MaterialCheckbox/index'
import { Grid } from '../MaterialCheckbox/styled'

// eslint-disable-next-line storybook/default-exports
interface TableComponentRowDataProps {
  id: string
}

interface HeadCheckboxComponentProps {
  data: any
  selected: string[]
  setSelected: any
  stroke?: boolean
}

interface RowCheckboxComponentProps {
  data: any
  selected: string[]
  setSelected: any
}

export const HeadCheckbox = ({
  data,
  selected,
  setSelected,
  stroke = false,
}: HeadCheckboxComponentProps) => {
  const headCheckboxSelected = (list: TableComponentRowDataProps[]) => {
    if (list.every((e) => selected.includes(e.id))) return true
    return false
  }

  const headCheckboxHandler = (list: TableComponentRowDataProps[]) => {
    if (list.every((e) => selected.includes(e.id))) {
      setSelected([])
      return
    }
    const selectedClone: string[] = []
    list.forEach((e) => selectedClone.push(e.id))
    setSelected(selectedClone)
  }

  return (
    <Grid header>
      <MaterialCheckbox
        stroke={stroke}
        onClick={() => headCheckboxHandler(data.rows)}
        isChecked={headCheckboxSelected(data.rows)}
      />
    </Grid>
  )
}

export const RowCheckbox = ({
  data,
  selected,
  setSelected,
}: RowCheckboxComponentProps) => {
  const rowCheckboxSelected = (id: string) => {
    if (selected.find((e: string) => e === id)) return true
    return false
  }

  const rowCheckboxHandler = (id: string) => {
    const selectedClone = [
      ...selected,
    ]

    if (selected.find((e: string) => e === id)) {
      const index = selected.findIndex((e: string) => e === id)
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
        onClick={() => rowCheckboxHandler(data.row.id)}
        isChecked={rowCheckboxSelected(data.row.id)}
      />
    </Grid>
  )
}

HeadCheckbox.propTypes = {
  data: PropTypes.object,
  selected: PropTypes.array,
  setSelected: PropTypes.func,
  stroke: PropTypes.bool,
}

RowCheckbox.propTypes = {
  data: PropTypes.object,
  selected: PropTypes.array,
  setSelected: PropTypes.func,
}
