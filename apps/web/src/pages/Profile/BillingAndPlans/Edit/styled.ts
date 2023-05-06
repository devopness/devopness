import styled from 'styled-components'

interface FieldWrapperProps {
  size: number
}

export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`

export const ConfirmButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
  align-items: center;
  display: flex;
  height: 126px;
  width: 100%;
`

export const LinkButton = styled.a`
  justify-content: center;
  align-items: center;
  display: flex;
  cursor: pointer;
  border-radius: 25px;
  font-family: Roboto;
  text-transform: uppercase;
  padding: 0px 15px;
  font-size: 13px;
  color: #ffffff;
  background-color: #786efd;
  max-height: 34px;
  height: 34px;
  line-height: 1;
  transition: filter 0.3s;
  user-select: none;
  text-decoration: none;
`

export const MultipleFieldWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`

export const Italic = styled.i`
  padding-right: 0.25em; // NOTE: default HTML space between words, using 'word-spacing: normal'
`

export const FieldWrapper = styled.div<FieldWrapperProps>`
  width: ${({ size }) => `${size}%`};
`
