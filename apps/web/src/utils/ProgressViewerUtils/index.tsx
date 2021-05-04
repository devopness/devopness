import React, { Fragment, useEffect } from 'react'

import { useActions } from 'src/app/redux/actions'

import ProgressViewerHeader from './ProgressViewerHeader'
import ProgressViewerTable from './ProgressViewerTable'

interface ProgressViewerUtilsProps {
  /**
   * The actionId property is reported in two ways:
   * Directly on the component and by the routing component
   */
  actionId: string
}

const ProgressViewerUtils = (props: ProgressViewerUtilsProps) => {
  const actionId: number = Number(props.actionId)

  const { startPollingOpenedAction, stopPollingOpenedAction } = useActions()

  useEffect(() => {
    startPollingOpenedAction(actionId)
    return () => {
      stopPollingOpenedAction()
    }
  }, [actionId])

  return (
    <Fragment>
      <ProgressViewerHeader />
      <ProgressViewerTable actionId={actionId} />
    </Fragment>
  )
}

export default ProgressViewerUtils
