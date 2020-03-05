import React from 'react'

import NoState from 'app/components/core/ZeroState'

import coloredLogo from 'assets/images/zero_state.svg'

import { useProfile } from 'app/redux/profile'

const DashboardNoState = () => {
  const { selectedRepos, providerLink } = useProfile()

  const handleConnectToGitHub = (value) => {
    const shouldOpenGithub = (
      !selectedRepos
    )
    shouldOpenGithub && location.replace(providerLink)
  }

  const noStateMessage = (
    <span>
      Before starting your project, you must <br />
      connect your code
    </span>
  )

  return (
    <NoState src={coloredLogo}
      text={noStateMessage}
      buttonText='Connect to a Github'
      handleClick={handleConnectToGitHub}
    />
  )
}

export default DashboardNoState
