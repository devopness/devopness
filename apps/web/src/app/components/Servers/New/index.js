import React from 'react'

import StepperAddServer from 'app/components/Servers/StepperAddServer'
import SubMenu from 'app/components/core/SubMenu'
import {
  ComponentContainer,
  GridContainer,
} from './styled'

const AddServer = () => {
  const menu = {
    titles: ['Server Setup']
  }
  return (
    <>
      <SubMenu menu={menu} />
      <ComponentContainer>
        <GridContainer>
          <StepperAddServer />
        </GridContainer>
      </ComponentContainer>
    </>
  )
}

export default AddServer
