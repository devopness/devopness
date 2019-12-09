import React from 'react'
import PropTypes from 'prop-types'
import Container from '@material-ui/core/Container'
import Grid from '@material-ui/core/Grid'

import Menu from 'app/components/core/Menu'
import Logo from 'app/components/core/Logo'
import Signature from 'app/components/core/Signature'

import { ContentGrid, NavbarGrid } from './styled'
import PopoverMenu from './PopoverMenu'

import Avatar from 'assets/images/wolf_avatar.svg'

const PrivatePageTemplate = ({ children }) => {
  return (
    <Grid container>
      <NavbarGrid className='navbar' item xs={12}>
        <Menu
          leftSide={<Logo height='21px' />}
          rightSide={<PopoverMenu avatar={Avatar} />}
        />
      </NavbarGrid>

      <ContentGrid item xs={12}>
        <Container>

          {children}

          <Signature />
        </Container>
      </ContentGrid>

    </Grid >
  )
}

PrivatePageTemplate.propTypes = {
  children: PropTypes.node.isRequired,
}

export default PrivatePageTemplate
