import styled, { css } from 'styled-components'

import { getColor, getFont } from '../../../../app/helpers/theme'
import ErrorMessageComponent from '../../../../app/components/core/ErrorMessage'

interface StyledProps {
  backgroundColor?: string;
  color?: string;
}

type GridProps = {
  header?: boolean;
}

export const Grid = styled.div<GridProps>`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${(props) => props?.header ? '10px' : '100%'};
`

export const ErrorMessage = styled(ErrorMessageComponent)`
  font-family: ${getFont('robotoDefault')}
`

const gridInformations = css`
  display: grid;
  grid-template-columns: 20px auto;
  grid-column-gap: 8px;
  align-items: center;
  padding-left: 5px;
  padding-right: 15px;
`

export const ContentInformation = styled.section`
  display: grid;
  grid-template-areas:
      "application_information"
      "branch_information";
  grid-template-columns: 1fr;
  grid-template-rows: 84px 1fr;
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
`

export const ContentApplicationInformation = styled.header`
  grid-area: application_information;
`

export const ApplicationInformation = styled.article`
  ${gridInformations}

  align-items: center;
  height: 41px;
  border-bottom: 1px solid ${getColor('gray20')};
  color: ${getColor('gray40')};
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
  background-color: ${props => props?.backgroundColor && props?.backgroundColor};
  color: white;

  > svg {
    color: ${props => props?.color && props?.color};
    fill: ${props => props?.color && props?.color};
  }
`

export const ContentValue = styled.div``

type ContentBranchInformationProps = {
  hasWarning?: boolean;
}

export const ContentBranchInformation = styled.header`
  grid-area: branch_information;
  background-color: ${(props: ContentBranchInformationProps) =>
    props.hasWarning
      ? getColor('progress20')
      : getColor('grayBackground')};
`

export const BranchInformation = styled.article`
  ${gridInformations}
  min-height: 42px;
`

export const BranchInformationAlert = styled(BranchInformation)`
  border-top: 1px solid ${getColor('gray20')};
  border-bottom: 1px solid ${getColor('gray20')};
`

export const BranchDescription = styled.span`
  color: #2E374E;
  font-family: Roboto;
  font-size: 13px;
  font-weight: bold;
`

export const CommitDescription = styled.span`
  color: #2E364E;
  font-family: Roboto;
  font-size: 13px;
  line-height: 18px;
`

export const CommitedAtDescription = styled.span`
  color: #9198A5;
  font-family: Roboto;
  font-size: 13px;
`

export const Link = styled.a`
  text-decoration: none;
  color: ${getColor('primary')};
`

export const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
`
