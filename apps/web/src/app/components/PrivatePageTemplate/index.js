import React from 'react'
import PropTypes from 'prop-types'
import Container from '@material-ui/core/Container'
import Grid from '@material-ui/core/Grid'

import Menu from 'app/components/core/Menu'
import Logo from 'app/components/core/Logo'
import Signature from 'app/components/core/Signature'

import { useProjects } from 'app/redux/projects'

import { CardContainer } from './styled'
import PopoverMenu from './PopoverMenu'

import Avatar from 'assets/images/wolf_avatar.svg'

const PrivatePageTemplate = ({ children }) => {
  const projects = useProjects()
  return (
    <Container>
      {console.log(projects)}
      <Grid container>
        <Grid className='navbar' item xs={12}>
          <Menu
            leftSide={<Logo />}
            rightSide={<PopoverMenu avatar={Avatar} />}
          />
        </Grid>

        <Grid item lg>
          &nbsp;
        </Grid>

        <Grid item lg={10} xs={12}>
          <CardContainer hasProject={projects.projectsList && projects.projectsList.length}>
            {children}
          </CardContainer>

          <Signature />
        </Grid>

        <Grid item lg>
          &nbsp;
        </Grid>
      </Grid>
    </Container>
  )
}

PrivatePageTemplate.propTypes = {
  children: PropTypes.node.isRequired,
}

export default PrivatePageTemplate
