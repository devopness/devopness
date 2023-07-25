import React, { useState } from 'react'

import styled from 'styled-components'

import MaterialCheckbox from 'src/components/MaterialCheckbox'

export default {
  title: 'Material Checkbox',
  component: MaterialCheckbox,
}

const Grid = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Default = () => {
  const [
    isActiveFirst,
    setActiveFirst,
  ] = useState(false)
  const [
    isActiveSecond,
    setActiveSecond,
  ] = useState(false)
  const [
    isActiveError,
    setActiveError,
  ] = useState(false)

  return (
    <Grid>
      <h2>Normal Checkbox</h2>
      <MaterialCheckbox
        isChecked={isActiveFirst}
        onClick={() => setActiveFirst(!isActiveFirst)}
      />

      <h2>Stroked Checkbox</h2>
      <MaterialCheckbox
        stroke
        isChecked={isActiveSecond}
        onClick={() => setActiveSecond(!isActiveSecond)}
      />

      <h2>Check box with error</h2>
      <MaterialCheckbox
        error={!isActiveError}
        isChecked={isActiveError}
        onClick={() => setActiveError(!isActiveError)}
      />
    </Grid>
  )
}
