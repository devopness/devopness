import styled, { css } from 'styled-components'

import BaseBarLoader from './BarLoader'
import BasePageLoader from './PageLoader'
import BaseCircleLoader from './CircleLoader'

export const PageContainer = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;

  & > div {
    margin: 40vh auto;
    text-align: center;

    & > img {
      margin: 0 auto;
      transform: scale(.5);
    }
  };
`

export const loaderMargin = css`
  &&& {
    margin: 20px;
  }
`

export const LoaderContainer = styled.div`
  display: flex;
  height: 42px;
  justify-content: center;
  align-items: center;
`

export const CircleLoader = styled(BaseCircleLoader)`
  ${loaderMargin}
`

export const PageLoader = styled(BasePageLoader)`
  ${loaderMargin}
`

export const BarLoader = styled(BaseBarLoader)`
  ${loaderMargin}
`
