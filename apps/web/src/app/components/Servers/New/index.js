import React from 'react'

import StepperAddServer from 'app/components/Servers/StepperAddServer'
import Section from 'app/components/core/Section'
import { ComponentContainer, GridContainer } from './styled'

const AddServer = () => {
  return (
    <>
      <Section>

        <ComponentContainer>
          <GridContainer>
            <StepperAddServer />
          </GridContainer>
        </ComponentContainer>
      </Section>
    </>
  )
}

export default AddServer
