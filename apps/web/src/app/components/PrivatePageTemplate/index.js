import React from 'react'
import PropTypes from 'prop-types'

import Menu from 'app/components/core/Menu'
import Logo from 'app/components/core/Logo'
import Signature from 'app/components/core/Signature'
import BreadCrumb from 'app/components/core/BreadCrumb'

import { GridContainer, NavbarGrid } from './styled'
import PopoverMenu from './PopoverMenu'

import Avatar from 'assets/images/wolf_avatar.svg'

const PrivatePageTemplate = ({ children, whiteBg }) => {
  return (
    <>
      <NavbarGrid className='navbar' item xs={12}>
        <Menu
          leftSide={<Logo height='21px' />}
          rightSide={<PopoverMenu avatar={Avatar} />}
        />
      </NavbarGrid>
      <BreadCrumb />
      <GridContainer container whiteBg={whiteBg}>

        {children}

        <Signature />
      </GridContainer >
    </>
  )
}

PrivatePageTemplate.propTypes = {
  children: PropTypes.node.isRequired,
  whiteBg: PropTypes.bool,
}

export default PrivatePageTemplate
