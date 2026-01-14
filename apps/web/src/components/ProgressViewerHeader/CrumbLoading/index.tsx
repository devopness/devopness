import { Fragment, memo } from 'react'

import { LoadingBar, LoadingRoundIcon, LoadingSquareIcon } from './styled'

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
      <LoadingBar $widthLoadingBar={widthLoadingBar} />
    </Fragment>
  )
}

export default memo(CrumbLoading)
