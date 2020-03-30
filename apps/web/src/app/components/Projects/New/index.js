import React from 'react'

import StepperNewProject from 'app/components/Projects/StepperNewProject'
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
          <StepperNewProject />
        </GridContainer>
      </ComponentContainer>
    </>
  )
}

export default ProjectsPage
