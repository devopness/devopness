import React, { Fragment, useEffect } from 'react'

import ProgressViewerHeader from './ProgressViewerHeader'
import ProgressViewerTable from './ProgressViewerTable'
import { useParams } from '@reach/router'
import { useRoutes } from 'src/redux/routes'

interface ProgressViewerUtilsProps {
  /**
   * The actionId property is reported in two ways:
   * Directly on the component and by the routing component
   */
  actionId: string
}

const ProgressViewerUtils = ({ actionId }: ProgressViewerUtilsProps) => {
  const { setPath } = useRoutes()

  const params = useParams()
  useEffect(() => {
    setPath(params)
  }, [actionId])
  return (
    <Fragment>
      <ProgressViewerHeader actionId={actionId} />
      <ProgressViewerTable actionId={actionId} />
    </Fragment>
  )
}

export default ProgressViewerUtils
