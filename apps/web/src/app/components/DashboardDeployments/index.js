import React, { useState } from 'react'

import Section from 'app/components/core/Section'
import NoState from 'app/components/core/Section/NoState'
import DialogAddDeployment from 'app/components/DialogAddDeployment'

import coloredLogo from 'assets/images/zero_state.svg'

const DashboardDeployments = () => {
  const [isModalVisible, setIsModalVisible] = useState(false)

  const handleNewDeployClose = () => {
    setIsModalVisible(false)
  }

  const handleClick = () => {
    setIsModalVisible(!isModalVisible)
  }

  return (
    <Section title='Deployments' >
      {isModalVisible
        ? <DialogAddDeployment
          isVisible={isModalVisible}
          handleClose={handleNewDeployClose}
        />
        : <NoState
          src={coloredLogo}
          text={<a>Before starting your project<br />you must connect your code</a>}
          buttonText='Connect to Github'
          handleClick={handleClick}
        />
      }
    </Section >
  )
}

export default DashboardDeployments
