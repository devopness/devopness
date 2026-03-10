import styled from 'styled-components'

interface Props {
  $noTopMargin?: boolean
  styles?: {
    bgWrapperContent?: string
    height?: string
  }
}

export const ContainerStyled = styled.div<Props>`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: auto;
  grid-column-gap: 30px;
  grid-row-gap: 30px;
  margin-top: ${(props) => (props?.$noTopMargin ? '0px' : '42px')};
  padding-left: 30px;
  padding-right: 30px;

  @media (max-width: 768px) {
    padding-left: 16px;
    padding-right: 16px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
`

export const WrapperContent = styled.section<Props>`
  grid-column: 4 / 10;

  @media (max-width: 768px) {
    grid-column: 1 / 14;
  }

  background: ${(props) =>
    props?.styles && props?.styles?.bgWrapperContent
      ? props?.styles?.bgWrapperContent
      : 'transparent'};
  height: ${(props) =>
    props?.styles && props?.styles?.height
      ? `${props?.styles?.height}px`
      : 'auto'};
`
