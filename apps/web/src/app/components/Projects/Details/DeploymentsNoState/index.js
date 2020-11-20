import React from 'react'
import { navigate } from '@reach/router'

import NoState from 'app/components/core/ZeroState'

import coloredLogo from 'assets/images/zero_state.svg'

const DashboardNoState = () => {
  const handleSocialConnection = (value) => {
    navigate(`/profile/source-providers/`)
  }

  const noStateMessage = (
    <span className='translate'>
      Before starting your project, you must <br />
      connect your code
    </span>
  )

  return (
    <NoState src={coloredLogo}
      text={noStateMessage}
      buttonText='Connect'
      handleClick={handleSocialConnection}
    />
  )
}

export default DashboardNoState
