import React from 'react'
import PropTypes from 'prop-types'

import Menu from 'app/components/core/Menu'
import Logo from 'app/components/core/Logo'
import Signature from 'app/components/core/Signature'

import { GridContainer, NavbarGrid, SignatureContainer } from './styled'
import PopoverMenu from './PopoverMenu'

import Avatar from 'assets/images/wolf_avatar.svg'

const PrivatePageTemplate = ({ children }) => {
  return (
    <>
      <NavbarGrid className='navbar' item xs={12}>
        <Menu
          leftSide={<Logo height='21px' />}
          rightSide={<PopoverMenu avatar={Avatar} />}
        />
      </NavbarGrid>
      <GridContainer container>

        {children}

        <SignatureContainer>
          <Signature />
        </SignatureContainer>
      </GridContainer >
    </>
  )
}

PrivatePageTemplate.propTypes = {
  children: PropTypes.node.isRequired,
}

export default PrivatePageTemplate
