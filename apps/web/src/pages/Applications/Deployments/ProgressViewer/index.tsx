import React, { useEffect, useState } from 'react'

import { useDeployments } from '../../../../app/redux/deployments'
import ProgressViewerUtils from '../../../../utils/ProgressViewerUtils'

const ProgressViewer = () => {
  const [actionId, setActionId] = useState<number>()

  const {
    openedDeployment,
  } = useDeployments()

  useEffect(() => {
    if (openedDeployment.data !== null && openedDeployment.data.last_action?.id) {
      setActionId(openedDeployment.data.last_action.id)
    }
  }, [openedDeployment.data])

  if (!actionId) {
    return <p>No action found.</p>
  }

  return <ProgressViewerUtils actionId={actionId} />
}

export default ProgressViewer
