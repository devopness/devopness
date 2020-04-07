import React from 'react'

import StepperEditProject from 'app/components/Projects/StepperEditProject'
import SubMenu from 'app/components/core/SubMenu'
import {
  ComponentContainer,
  GridContainer,
} from './styled'

const ProjectsPage = () => {
  const menu = {
    titles: [
      'Project setup'
    ]
  }
  return (
    <>
      <SubMenu menu={menu} />
      <ComponentContainer>

        <GridContainer>
          <StepperEditProject />
        </GridContainer>
      </ComponentContainer>
    </>
  )
}

export default ProjectsPage
