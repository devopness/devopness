import styled, { css } from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

interface StyledProps {
  backgroundColor?: string
  color?: string
}

interface DetailContentValueProps {
  fontWeightBold?: boolean
}

interface ContentDetailProps {
  hasWarning?: boolean
}

interface GridProps {
  header?: boolean
}
interface FieldWrapperProps {
  size: number
}

export const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
`

const gridInformations = css`
  display: grid;
  grid-template-columns: 20px auto;
  grid-column-gap: 8px;
  align-items: center;
  padding-right: 15px;
`

export const ContainerInformation = styled.section`
  display: grid;
  grid-template-areas:
    'header_information'
    'content_detail';
  grid-template-columns: 1fr;
  grid-template-rows: 84px 1fr;
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
`

export const HeaderInformation = styled.header`
  grid-area: header_information;
`

export const ContentInformation = styled.article`
  ${gridInformations}

  align-items: center;
  height: 41px;
  border-bottom: 1px solid ${getColor('gray20')};
  color: ${getColor('tailwind.blue.800')};
  font-weight: bold;
`

export const ContentIcon = styled.div<StyledProps>`
  max-width: 20px;
  width: 100%;
  max-height: 20px;
  height: 100%;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${(props) =>
    props?.backgroundColor && props.backgroundColor};
  color: white;

  > svg {
    color: ${(props) => props?.color && props?.color};
    fill: ${(props) => props?.color && props?.color};
  }
`

export const ContentValue = styled.div``

export const ContentDetail = styled.header<ContentDetailProps>`
  grid-area: content_detail;
  background-color: ${getColor('grayBackground')};
`

export const DetailContentInformation = styled.article`
  ${gridInformations}
  min-height: 42px;
`

export const DetailContentInformationAlert = styled.article`
  ${gridInformations}
  min-height: 42px;
  border-top: 1px solid ${getColor('gray20')};
  border-bottom: 1px solid ${getColor('gray20')};
`

export const DetailContentValue = styled.span<DetailContentValueProps>`
  color: #2e364e;
  font-family: Roboto;
  font-size: 13px;
  line-height: 18px;
  ${({ fontWeightBold }) => css`
    font-weight: fontWeightBold ? 'bold' : 'normal';
  `}
`

export const Grid = styled.div<GridProps>`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${(props) => (props.header ? '10px' : '100%')};
`

export const MultipleFieldWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`
export const FieldWrapper = styled.div<FieldWrapperProps>`
  width: ${({ size }) => `${size}%`};
`
