import React from 'react'
import PropTypes from 'prop-types'
import { Link } from '@reach/router'

import Menu from 'app/components/core/Menu'
import Logo from 'app/components/core/Logo'
import Signature from 'app/components/core/Signature'
import BreadCrumb from 'app/components/core/BreadCrumb'

import { Container, GridContainer, NavbarGrid, Header } from './styled'
import PopoverMenu from './PopoverMenu'

const PrivatePageTemplate = ({ children, whiteBg }) => {
  const path = window.location.pathname
  const shouldRenderBreadCrumb = path !== '/onboarding/'
  return (
    <Container>
      <Header>
        <NavbarGrid className='navbar' item xs={12}>
          <Menu
            leftSide={
              <Link to={`/projects/`}>
                <Logo variant='white' height='21px' />
              </Link>
            }
            rightSide={<PopoverMenu />}
          />
        </NavbarGrid>

        {
          shouldRenderBreadCrumb &&
            <BreadCrumb />
        }
      </Header>

      <GridContainer container whiteBg={whiteBg}>
        {children}
      </GridContainer >

      <Signature />
    </Container>
  )
}

PrivatePageTemplate.propTypes = {
  children: PropTypes.node.isRequired,
  whiteBg: PropTypes.bool,
}

export default PrivatePageTemplate
