/**
 * The components defined in this file are made just for demonstrative purposes
 * and consumed by Table.stories.tsx
 */

import React from 'react'

import { CheckBox } from '@devopness/ui-react'
import PropTypes from 'prop-types'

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

export function HeadCheckbox({
  data,
  selected,
  setSelected,
  stroke = false,
}: HeadCheckboxComponentProps) {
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
    <div
      style={{
        height: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
      }}
    >
      <CheckBox
        isStroke={stroke}
        onClick={() => headCheckboxHandler(data.rows)}
        isChecked={headCheckboxSelected(data.rows)}
      />
    </div>
  )
}

export function RowCheckbox({
  data,
  selected,
  setSelected,
}: RowCheckboxComponentProps) {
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
    <div
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
      }}
    >
      <CheckBox
        onClick={() => rowCheckboxHandler(data.row.id)}
        isChecked={rowCheckboxSelected(data.row.id)}
      />
    </div>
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
