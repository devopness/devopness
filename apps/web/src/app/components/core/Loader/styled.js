import styled, { css } from 'styled-components'

import BaseBarLoader from './BarLoader'
import BasePageLoader from './PageLoader'
import BaseCircleLoader from './CircleLoader'
import { getColor } from 'app/helpers/theme'

export const PageContainer = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index:999;
  background-color:${getColor('white')}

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

export const ContainerCometSpinLoader = styled.div`
  padding-top: ${({ paddingTop }) => paddingTop && paddingTop};
`

export const LoaderContainer = styled.div`
  padding-top: ${({ paddingTop }) => paddingTop && paddingTop};
  display: flex;
  height: 42px;
  justify-content: ${({ alignLeft }) => alignLeft ? 'left' : 'center'};
  align-items: ${({ alignLeft }) => alignLeft ? 'left' : 'center'};
`

export const CircleLoader = styled(BaseCircleLoader)`
  &&& {
    margin: 10px;
  }
`

export const PageLoader = styled(BasePageLoader)`
  ${loaderMargin}
`

export const BarLoader = styled(BaseBarLoader)`
  ${loaderMargin}
`
