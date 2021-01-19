import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import { useDeployments } from '../../../../app/redux/deployments'
import ProgressViewerUtils from '../../../../utils/ProgressViewerUtils'

const ProgressViewer = () => {
  const [actionId, setActionId] = useState<number>(0)
  const [storeLog, setStoreLog] = useState<SdkModels.Log | null>(null)

  const { deployId } = useParams()
  const {
    openedDeployment,
    actionStepLog,
    fetchDeployment,
    resetOpenedDeployment,
    fetchDeploymentStepLog,
    resetDeploymentStepLog,
  } = useDeployments()

  const queryLogStorageByOrder = (storeLog: SdkModels.Log, stepOrder: number): SdkModels.ServerActionLogStep | undefined => {
    const [firstServer] = storeLog.servers
    const firstServerStepsLog = firstServer.steps || []

    return firstServerStepsLog?.find(step => (step.order === stepOrder))
  }

  const handleFetchDeploymentLog = (deploymentId: number, deploymentStepOrder: number) => {
    if (storeLog !== null) {
      const logLoaded = Boolean(queryLogStorageByOrder(storeLog, deploymentStepOrder))

      if (!logLoaded) {
        fetchDeploymentStepLog(deploymentId, deploymentStepOrder)
      }
    } else {
      fetchDeploymentStepLog(deploymentId, deploymentStepOrder)
    }
  }

  const handleStoreLog = () => {
    const newLogAction: SdkModels.Log = actionStepLog.data
    const [serverNewLog] = newLogAction.servers
    const serverNewStepsLog = (serverNewLog.steps || [])
    const [newStepsLog] = serverNewStepsLog

    if (storeLog !== null) {
      const logLoaded = Boolean(queryLogStorageByOrder(storeLog, newStepsLog.order))

      if (!logLoaded) {
        const [firstServerStoreLog] = storeLog.servers
        const firstServerStepsLog = firstServerStoreLog.steps || []

        const newServerStoreLog: SdkModels.Log = {
          ...newLogAction,
          servers: [
            {
              ...firstServerStoreLog,
              steps: [
                ...firstServerStepsLog,
                newStepsLog
              ]
            }
          ]
        }

        setStoreLog(newServerStoreLog)
      }
    } else {
      setStoreLog(newLogAction)
    }
  }

  useEffect(() => {
    if (actionStepLog.data !== null) {
      handleStoreLog()
    }
  }, [actionStepLog.data])

  useEffect(() => {
    if (openedDeployment.data !== null && openedDeployment.data.last_action?.id) {
      setActionId(openedDeployment.data.last_action.id)
    }
  }, [openedDeployment.data])

  useEffect(() => {
    fetchDeployment(deployId)
    return () => {
      resetDeploymentStepLog()
      resetOpenedDeployment()
    }
  }, [])

  return <ProgressViewerUtils
    actionId={actionId}
    logData={storeLog}
    handleFetchLog={handleFetchDeploymentLog}
  />
}

export default ProgressViewer
