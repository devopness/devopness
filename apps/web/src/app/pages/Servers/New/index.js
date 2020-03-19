import React from 'react'

import StepperAddServer from 'app/components/StepperAddServer'

import {
  ComponentContainer,
  GridContainer,
  TitleContainer,
  Title,
} from './styled'

const AddServer = () => {
  return (
    <ComponentContainer>

      <TitleContainer>
        <Title>Server Setup</Title>
      </TitleContainer>

      <GridContainer>
        <StepperAddServer />
      </GridContainer>
    </ComponentContainer>
  )
}

export default AddServer
