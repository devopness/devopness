import React, { Fragment } from 'react'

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

  return (
    <Fragment>
      <ProgressViewerHeader actionId={actionId} />
      <ProgressViewerTable actionId={actionId} />
    </Fragment>
  )
}

export default ProgressViewerUtils
