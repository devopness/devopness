import styled from 'styled-components'

type TextDefaultProps = {
  $fontFamily?: string
  $mainColor?: string
  $complementaryColor?: string
  children: React.ReactNode
}

export const Wrapper = styled.div`
  width: 100%;
`

export const Line = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 1px;
  background-color: #dde4fd;
`

export const Title = styled.h1<TextDefaultProps>`
  width: 100%;
  color: ${({ $mainColor }) => $mainColor};
  font-family: ${({ $fontFamily }) => $fontFamily};
  font-size: 24px;
  font-weight: 600;
`

export const Paragraph = styled.p<TextDefaultProps>`
  width: 100%;
  color: ${({ $mainColor }) => $mainColor};
  font-family: ${({ $fontFamily }) => $fontFamily};
  font-size: 13px;
  line-height: 1.5;

  a {
    color: ${({ $complementaryColor }) => $complementaryColor};
  }
`
