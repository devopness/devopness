import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import videoSignUp from 'assets/images/signup_devopness.mp4'
import { getPropsBackground, getPropsColor, getFont } from 'app/helpers/theme'

import 'animate.css/animate.min.css'

const Switch = ({ className }) => {
  return (
    <div className={className}>
      <video autoPlay loop muted playsinline >
        <source src={videoSignUp} type='video/mp4' />
      </video>
    </div>
  )
}

Switch.propTypes = {
  className: PropTypes.string,
}

export default styled(Switch)`
  background-color: ${getPropsBackground()};
  position: relative;
  height: 80vh;
    
  & .imageCover {
      width:100%;
      left: 0;
      bottom:0;
      position: absolute;
      max-height: 90%;
  
    & img {
      max-width: 100%;
    }
  }

  & > .switcher {
      margin: 0 40px;
      padding: 3px;
      display: flex;
      background-color: ${getPropsBackground('stroke')};
      border-radius: 20px;
  
    span {
      flex-grow: 1;
      margin: 0;
      font-size: .8em;
      padding: 10px;
      color: ${getPropsColor()};
      border-radius: 20px 20px;
      text-transform: uppercase;
      font-family: ${getFont('robotoDefault')};
      cursor: pointer;
    }

    .selected {
      background-color: ${getPropsColor()};
      color: ${getPropsBackground()};
    }
  }
`
