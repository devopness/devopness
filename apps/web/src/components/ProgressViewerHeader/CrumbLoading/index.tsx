import React, { Fragment, memo } from 'react'

import { LoadingRoundIcon, LoadingSquareIcon, LoadingBar } from './styled'

interface CrumbLoadingProps {
  /**
   * Loading bar width
   */
  widthLoadingBar: number
  /**
   * Badge loading variations
   */
  typeWrapperIcon?: 'wrapperRoundIcon' | 'wrapperSquareIcon'
}

function CrumbLoading({ widthLoadingBar, typeWrapperIcon }: CrumbLoadingProps) {
  return (
    <Fragment>
      {typeWrapperIcon ? (
        typeWrapperIcon === 'wrapperRoundIcon' ? (
          <LoadingRoundIcon />
        ) : (
          <LoadingSquareIcon />
        )
      ) : null}
      <LoadingBar widthLoadingBar={widthLoadingBar} />
    </Fragment>
  )
}

export default memo(CrumbLoading)
