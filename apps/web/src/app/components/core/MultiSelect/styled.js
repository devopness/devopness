import styled from 'styled-components'
import { getColor, getFont } from 'src/helpers/theme'

export const Container = styled.div`
    & label{
    color: ${getColor('secondary')};
    font-size: 16px;
    font-family: ${getFont('robotoDefault')};
    text-align: left;
  }
`
export const Options = styled.div`
  padding:1em 0px;
  display:grid;
  grid-gap:1em;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)) ;

`

export const LabelContainer = styled.div`
  width:100%;
  padding:1em 0px;

`
export const Option = styled.div`
  display:grid;
  grid-gap:1em;
  grid-template-columns:min-content 1fr;
  align-items: center;
`

export const Selector = styled.div`
  border-radius:50%;
  height:1.5em;
  width:1.5em;
  display:flex;
  justify-content:center;
  align-items:center;
  color:white;
  border:1px solid ${getColor('primary')};
  background-color: ${props => props.checked && getColor('primary')};
`
