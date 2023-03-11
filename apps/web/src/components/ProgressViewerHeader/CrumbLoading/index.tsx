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

const CrumbLoading = ({
  widthLoadingBar,
  typeWrapperIcon,
}: CrumbLoadingProps) => (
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

export default memo(CrumbLoading)
