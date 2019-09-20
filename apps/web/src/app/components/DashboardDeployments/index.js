import React, { useState } from 'react'

import Button from 'app/components/core/Button'

import Section from 'app/components/core/Section'
import NoState from 'app/components/core/Section/NoState'
import DialogAddDeployment from 'app/components/DialogAddDeployment'

import coloredLogo from 'assets/images/zero_state.svg'

const DashboardDeployments = () => {
  const [isModalVisible, setIsModalVisible] = useState(false)
  const handleNewDeployClick = () => {
    setIsModalVisible(true)
  }
  const handleNewDeployClose = () => {
    setIsModalVisible(false)
  }
  const addButton = (
    <Button
      onClick={handleNewDeployClick}
      small
      opacity={0.8}
    >
      Add deploy
    </Button>
  )
  return (
    <Section title='Deployments' action={addButton} >
      <DialogAddDeployment
        isVisible={isModalVisible}
        handleClose={handleNewDeployClose}
      />
      <NoState
        src={coloredLogo}
        text={<p>Before starting your project<br />you must connect your code</p>}
        buttonText='Start Now'
        handleClick={console.log}
      />
    </Section>
  )
}

export default DashboardDeployments
