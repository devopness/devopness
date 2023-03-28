import React from 'react'

import ProgressViewerUtils from 'src/utils/ProgressViewerUtils'

interface ActionsDetailsProps {
  actionId: string
}

const ActionsDetails = ({ actionId }: ActionsDetailsProps) => {
  return <ProgressViewerUtils actionId={actionId} />
}

export default ActionsDetails
