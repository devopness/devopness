import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { useDeployments } from '../../../../app/redux/deployments'
import ProgressViewerUtils from '../../../../utils/ProgressViewerUtils'

const ProgressViewer = () => {
  const [actionId, setActionId] = useState<number>()

  const { deployId } = useParams()
  const {
    openedDeployment,
    fetchDeployment,
    resetOpenedDeployment,
  } = useDeployments()

  useEffect(() => {
    if (openedDeployment.data !== null && openedDeployment.data.last_action?.id) {
      setActionId(openedDeployment.data.last_action.id)
    }
  }, [openedDeployment.data])

  useEffect(() => {
    fetchDeployment(deployId)
    return () => {
      resetOpenedDeployment()
    }
  }, [])

  return <ProgressViewerUtils actionId={actionId} />
}

export default ProgressViewer
