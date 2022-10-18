import styled, { css } from 'styled-components'

interface DetailContentValueProps {
  fontWeightBold?: boolean
}

interface DetailContentInformationProps {
  noIcon?: boolean
}

const gridInformation = css`
  display: grid;
  grid-template-columns: 20px auto;
  grid-column-gap: 8px;
  align-items: center;
  padding-left: 5px;
  padding-right: 15px;
`

interface StyledProps {
  backgroundColor?: string
  color?: string
}

export const DetailContentInformation = styled.article<DetailContentInformationProps>`
  ${gridInformation}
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
