import styled from 'styled-components'

import { getFont, getPropsColor } from 'src/helpers/theme'

export const ChecklistContainer = styled.div`
  position: fixed;
  bottom: 25px;
  right: 30px;
  z-index: 2;
`
export const ChecklistLaunch = styled.div`
  position: absolute;
  cursor: pointer;
  display: flex;
  align-items: center;
  width: max-content;
  height: 60px;
  background-color: #121126;
  border-radius: 8px;
  right: 0;
  bottom: 0;

  @media screen and (max-width: 768px) {
    display: none;
  }
`

// TODO: Temporary interpolation to fix styled-components types issue with getPropsColor
export const Text = styled.p`
  color: ${(props: any) => getPropsColor('white')(props)};
  font-family: ${getFont('roboto')};
  font-size: 1.2rem;
  margin: 0px 20px;

  & path {
    stroke: ${(props: any) => getPropsColor('white')(props)} !important;
  }
`

export const Hidden = styled.div`
  display: none;
`
