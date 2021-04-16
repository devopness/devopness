import styled from 'styled-components'
interface StyledProps {
  borderColor: string
  backgroundColor: string
}

export const Container = styled.div<StyledProps>`
  display: flex;
  max-width: 100%;
  height: 63px;
  border-bottom: 1px solid;
  border-color: ${(props) => props.borderColor};
  background-color: ${(props) => props.backgroundColor};
  position: relative;
`
