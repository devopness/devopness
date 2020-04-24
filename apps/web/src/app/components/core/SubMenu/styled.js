import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import { getColor } from 'app/helpers/theme'

export const Container = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  border-bottom: 1px solid ${getColor('stroke')};
  height: 42px;
  padding: 0 30px;
  width:100%;
  box-sizing:border-box;
  position:sticky;
  top: 107px;
  z-index: 998;
  background-color: ${getColor('white')};
`
export const Titles = styled.div`
  display:grid;
  grid-template-columns: repeat(auto-fit, minmax(50px,1fr));
  grid-gap:30px;
  width:50% ;
  max-width:360px;

`
export const Buttons = styled.div`
  display:grid;
  grid-gap:30px;
  grid-template-columns: repeat(auto-fit, minmax(50px,1fr));
  width:50% ;
  max-width:360px;
  justify-items:end;

`

export const Title = styled(CoreText)`
  font-size:13px;
  &:first-child{
    color: #2E374E;
    font-size:14px;
    font-weight: bold;
  }
`

export const Button = styled(CoreButton)`
  &&&{
    height: 27px;
    width: fit-content;
    font-size: 13px;
    padding:0px;
  }
`
