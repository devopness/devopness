import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import ProgressViewerUtils from '../../../utils/ProgressViewerUtils'
import { useServices } from '../../../redux/services'
import { SdkModels } from '@devopness/sdk-js'

const ProgressViewer = () => {
  const [actionId, setActionId] = useState<number>(0)
  const [logData, setLogData] = useState<SdkModels.Log | null>(null)

  const { serviceId } = useParams()

  const {
    openedService,
    actionStepLog,
    fetchServiceById,
    resetServiceData,
    fetchServiceActionStatusStepLog,
    fetchServiceActionReloadStepLog,
    fetchServiceActionRestartStepLog,
    resetServiceActionsStepLog
  } = useServices()

  const handleFetchLog = () => {
    const actionType: SdkModels.ActionType | undefined = openedService.data?.last_action?.type

    if (actionType === SdkModels.ActionType.Status) {
      fetchServiceActionStatusStepLog(serviceId)
    } else if (actionType === SdkModels.ActionType.Reload) {
      fetchServiceActionReloadStepLog(serviceId)
    } else if (actionType === SdkModels.ActionType.Restart) {
      fetchServiceActionRestartStepLog(serviceId)
    }
  }

  const mountLogData = () => {
    const actionType: SdkModels.ActionType | undefined = openedService.data?.last_action?.type

    const status = actionStepLog.status.data
    const reload = actionStepLog.reload.data
    const restart = actionStepLog.restart.data

    if (actionType === SdkModels.ActionType.Status) {
      setLogData(status)
    } else if (actionType === SdkModels.ActionType.Reload) {
      setLogData(reload)
    } else if (actionType === SdkModels.ActionType.Restart) {
      setLogData(restart)
    }
  }

  useEffect(() => {
    mountLogData()
  }, [
    actionStepLog.status.data,
    actionStepLog.reload.data,
    actionStepLog.restart.data
  ])

  useEffect(() => {
    if (openedService.data && openedService.data.last_action?.id) {
      setActionId(openedService.data.last_action.id)
    }
  }, [openedService.data])

  useEffect(() => {
    fetchServiceById(serviceId)
    return () => {
      resetServiceData()
      resetServiceActionsStepLog()
    }
  }, [])

  return <ProgressViewerUtils
    actionId={actionId}
    handleFetchLog={handleFetchLog}
    logData={logData}
  />
}

export default ProgressViewer
