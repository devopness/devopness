import React from 'react'

import StepperNewProject from 'app/components/Projects/StepperNewProject'
import Section from 'app/components/core/Section'

import {
  ComponentContainer,
  GridContainer,
} from './styled'

const NewProjectsPage = () => {
  return (
    <Section>
      <ComponentContainer>

        <GridContainer>
          <StepperNewProject />
        </GridContainer>
      </ComponentContainer>
    </Section>
  )
}

export default NewProjectsPage
