import React, { memo } from 'react'

import { Redirect } from '@reach/router'
import path from 'path'

export default memo(function PipelineStepDetails() {
  const redirectToSummary = path.join(location.pathname, '..')
  return (
    <Redirect
      noThrow
      replace
      to={redirectToSummary}
    />
  )
})
