import React from 'react'

import StepperAddServer from 'app/components/Servers/StepperAddServer'
import SubMenu from 'app/components/core/SubMenu'
import Section from 'app/components/core/Section'
import { ComponentContainer, GridContainer } from './styled'

const AddServer = () => {
  const menu = {
    titles: ['Server Setup']
  }
  return (
    <>
      <SubMenu menu={menu} />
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
