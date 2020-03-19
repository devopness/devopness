import React from 'react'
import PropTypes from 'prop-types'

import Highlight from 'app/components/core/Highlight'
import bodyImage from 'assets/images/ubuntu_dvpn.svg'

import { Step, SubText, Header, ServerInfoItem, Button } from '../styled'

const ServerInfoStep = (props) => (
  <Step StepItem={ServerInfoItem} {...props}>
    <Header variant='h4'>
      Something you need to know before setup
    </Header>

    <SubText variant='subtitle2'>
      We only support <Highlight>Ubuntu 18 variation</Highlight> and recommend the use in machines without production environment.
    </SubText>

    <img src={bodyImage} alt='Cloud Provider' />

    <Button onClick={props.nextStep}>Next</Button>
  </Step>
)

ServerInfoStep.propTypes = {
  nextStep: PropTypes.func.isRequired,
}

export default ServerInfoStep
