import React from 'react'

import EmptyData from 'src/components/EmptyData'
import { getImageAssetURLFor } from 'src/helpers/assets'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'

const EMPTY_DAEMONS = getImageAssetURLFor('daemons_module.svg')

export interface NotFoundProps {
  subject: string
}

function NotFound({ subject }: NotFoundProps) {
  useBreadcrumbState({
    isValidating: false,
    isLoading: false,
    isError: false,
  })
  return (
    <div>
      <EmptyData
        image={EMPTY_DAEMONS}
        message="
        404. We can't find the page you're looking for.
        Go to the homepage."
      />
    </div>
  )
}

export default NotFound
