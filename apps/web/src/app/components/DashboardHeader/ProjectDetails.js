import React, { useState } from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import Grid from '@material-ui/core/Grid'

import Logo from 'app/components/core/Logo'
import Text from 'app/components/core/Text'
import Button from 'app/components/core/Button'
import DialogAddProjectImage from 'app/components/DialogAddProjectImage'

import { getPropsBackground, getPropsColor, getFont } from 'app/helpers/theme'

import imagePlaceholder from 'assets/images/box_logo.png'

const ProjectDetails = ({ className }) => {
  const [modalIsVisible, setModalIsVisible] = useState(false)

  return (
    <Grid container className={className}>
      <DialogAddProjectImage
        modalIsVisible={modalIsVisible}
        handleClose={() => setModalIsVisible(false)}
      />

      <Grid item xs={5}>
        <div className='logo'>
          {/* TODO: use profile */}
          <Logo src={imagePlaceholder} />

          <Button onClick={() => setModalIsVisible(true)} small>
            Insert Logo
          </Button>
        </div>
      </Grid>
      <Grid item xs={7}>
        <div className='title'>
          <div className='state on'>on</div>
          <Text variant='h5' color='secondary'>Devopness</Text>
        </div>
        <Button className='on'>View page</Button>
      </Grid>
    </Grid>
  )
}

ProjectDetails.propTypes = {
  className: PropTypes.string.isRequired,
}

export default styled(ProjectDetails)`
  & > div {
    display: flex;
    flex-direction: column;
  }

  .logo {
    width: 128px;
    height: 128px;
    border-radius: 40px;
    background-color: ${getPropsBackground('white')};
    border: 1px solid ${getPropsBackground('stroke')};

    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    img {
      width: 100px;
      margin: 10px 0;
      vertical-align: middle;
    }

    button {
      position: absolute;
      transform: scale(.75);
      padding: 10px 20px;
    }
  }

  .title {
    display: flex;
    flex-grow: 1;


    .state {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 10px;
      text-transform: uppercase;
      font-family: ${getFont('robotoDefault')};
      font-size: .8em;
    }
  }

  .on {
    background-color: ${getPropsColor('success')};
    color: ${getPropsBackground('white')};
  }

  button {
    margin: 0 auto;
    width: 100%;
  }
`
