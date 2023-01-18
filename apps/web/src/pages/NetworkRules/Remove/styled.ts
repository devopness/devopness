import { getColor } from 'src/helpers/theme'
import styled, { css } from 'styled-components'

interface DetailContentValueProps {
  fontWeightBold?: boolean
}

interface DetailContentInformationProps {
  noIcon?: boolean
}

interface ContentDetailProps {
  hasWarning?: boolean
}

interface StyledProps {
  backgroundColor?: string
  color?: string
}

const gridInformations = css`
  display: grid;
  grid-template-columns: 20px auto;
  grid-column-gap: 8px;
  align-items: center;
  padding-left: 5px;
  padding-right: 15px;
`

export const ComponentContainer = styled.div`
  display: grid;
  grid-column: span 12;
`

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-gap: 30px;
`
export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
`

export const CancelButton = styled.div`
  grid-column: 5 / 6;
  grid-row: 1 / 2;
`

export const ConfirmButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`
export const ContentDetail = styled.header<ContentDetailProps>`
  grid-area: content_detail;
  background-color: ${getColor('failed10')};
`

export const DetailContentInformation = styled.article<DetailContentInformationProps>`
  ${gridInformations}
  min-height: 42px;
  ${({ noIcon }) => css`
    grid-template-columns: ${noIcon ? 'auto' : '20px auto'};
    padding-left: ${noIcon ? '15px' : '5px'};
  `}
`

export const DetailContentValue = styled.span<DetailContentValueProps>`
  color: #2e364e;
  font-family: Roboto;
  font-size: 13px;
  line-height: 18px;
  ${({ fontWeightBold }) => css`
    font-weight: ${fontWeightBold ? 'bold' : 'normal'};
  `}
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
