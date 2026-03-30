import styled, { css } from 'styled-components'

interface DetailContentValueProps {
  $fontWeightBold?: boolean
}

interface DetailContentInformationProps {
  $noIcon?: boolean
  $isIconAfterLabel?: boolean
  $backgroundColor?: string
}

const gridInformation = css`
  display: grid;
  grid-template-columns: 20px auto;
  grid-column-gap: 8px;
  align-items: center;
  padding: 15px;
`

interface StyledProps {
  $backgroundColor?: string
  color?: string
}
export const DetailContentInformation = styled.article<DetailContentInformationProps>`
  ${gridInformation}
  ${({ $noIcon, $isIconAfterLabel }) => css`
    grid-template-columns: ${$noIcon || $isIconAfterLabel
      ? 'auto'
      : '20px auto'};
    padding-left: ${$noIcon || $isIconAfterLabel ? '10px' : '5px'};
    min-width: 0;
  `}
  background-color: ${(props) =>
    props?.$backgroundColor && props.$backgroundColor};
`

export const DetailContentValue = styled.span<DetailContentValueProps>`
  color: #2e364e;
  font-family: Roboto;
  font-size: 13px;
  line-height: 18px;
  ${({ $fontWeightBold }) => css`
    font-weight: ${$fontWeightBold ? 'bold' : 'normal'};
  `}
  overflow-wrap: anywhere;
  word-break: break-word;
`

export const PrefixWrapper = styled.span<{
  $showMarginRight?: boolean
}>`
  margin-right: ${({ $showMarginRight }) =>
    $showMarginRight ? '5px' : 'auto'};
`

export const ContentIcon = styled.div<StyledProps>`
  max-width: 20px;
  width: 100%;
  max-height: 20px;
  padding: 1px;
  height: 100%;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${(props) =>
    props?.$backgroundColor && props.$backgroundColor};
  color: white;
`
