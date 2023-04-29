import React from 'react'

import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import ProgressViewerUtils from 'src/utils/ProgressViewerUtils'

interface ActionsDetailsProps {
  actionId: string
}

const ActionsDetails = ({ actionId }: ActionsDetailsProps) => {
  useActionBreadcrumb({ actionId })
  return <ProgressViewerUtils actionId={actionId} />
}

export default ActionsDetails
