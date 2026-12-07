import { getColor } from 'src/helpers/theme'
import styled, { css } from 'styled-components'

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

const ContentValue = styled.div``

const ContentIcon = styled.div<StyledProps>`
  max-width: 20px;
  width: 100%;
  max-height: 20px;
  height: 100%;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${(props) =>
    props?.backgroundColor && props?.backgroundColor};
  color: white;

  > svg {
    color: ${(props) => props?.color && props?.color};
    fill: ${(props) => props?.color && props?.color};
  }
`

const BranchInformation = styled.article`
  ${gridInformations}
  min-height: 42px;
`

const BranchInformationAlert = styled(BranchInformation)`
  border-top: 1px solid ${getColor('slate.300')};
  border-bottom: 1px solid ${getColor('slate.300')};
`

const CommitDescription = styled.span`
  color: #2e364e;
  font-family: Roboto;
  font-size: 13px;
  line-height: 18px;
  overflow-wrap: anywhere;
  word-break: break-word;
`

const CommitedAtDescription = styled.span`
  color: #9198a5;
  font-family: Roboto;
  font-size: 13px;
`

const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
`

export {
  BranchInformation,
  BranchInformationAlert,
  CommitDescription,
  CommitedAtDescription,
  ContentIcon,
  ContentValue,
  Img,
}
