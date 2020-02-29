import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

import { useActions } from 'app/redux/actions'

import LoaderView from './LoaderView'
import CodeView from './CodeView'

const WaitStep = ({ data, handleClose }) => {
  const { hasPendingServer, listCompletedServers } = useActions()
  const [completedSetupCount, setCompletedSetupCount] = useState(listCompletedServers.length)
  const [isSetupCompleted, setIsSetupCompleted] = useState(false)

  useEffect(() => {
    // check when setup is completed
    listCompletedServers.length > completedSetupCount && setIsSetupCompleted(true)
    setCompletedSetupCount(listCompletedServers.length)
  }, [listCompletedServers])

  if (hasPendingServer || isSetupCompleted) {
    return <LoaderView data={data} handleClose={handleClose} />
  }

  return <CodeView />
}

WaitStep.propTypes = {
  data: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default WaitStep
