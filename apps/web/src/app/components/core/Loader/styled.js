import styled, { css } from 'styled-components'

import BaseBarLoader from './BarLoader'
import BasePageLoader from './PageLoader'
import BaseCircleLoader from './CircleLoader'
import BaseCircleBubbleSpinLoader from './CircleBubbleSpinLoader'

import { getColor } from 'app/helpers/theme'

export const PageContainer = styled.div`
  position: fixed;
  top: 150px;
  left: 0;
  right: 0;
  z-index:999;
  background-color:${getColor('white')};
  height:calc(100% - 150px);
  display:flex;
  justify-content:center;
  align-items:center;
  text-align: center;
  box-sizing: border-box;
  & > div {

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

export const BubbleSpinLoader = styled(BaseCircleBubbleSpinLoader)`
  ${loaderMargin}
`
