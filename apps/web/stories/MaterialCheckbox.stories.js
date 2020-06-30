import React, { useState } from 'react'
import styled from 'styled-components'

import MaterialCheckbox from 'app/components/core/MaterialCheckbox'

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
  const [isActive, setActive] = useState(false)

  return (
    <Grid>
      <h2>Normal Checkbox</h2>
      <MaterialCheckbox />

      <h2>Stroked Checkbox</h2>
      <MaterialCheckbox stroke isChecked={isActive} onClick={() => setActive(!isActive)} />

      <h2>Check box with error</h2>
      <MaterialCheckbox error />
    </Grid>
  )
}
