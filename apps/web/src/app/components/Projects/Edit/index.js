import React from 'react'

import StepperEditProject from 'app/components/Projects/StepperEditProject'
import Section from 'app/components/core/Section'
import {
  ComponentContainer,
  GridContainer,
} from './styled'

const ProjectsPage = () => {
  return (
    <>
      <Section>
        <ComponentContainer>

          <GridContainer>
            <StepperEditProject />
          </GridContainer>
        </ComponentContainer>
      </Section>
    </>
  )
}

export default ProjectsPage
