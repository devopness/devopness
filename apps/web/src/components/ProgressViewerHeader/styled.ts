import { SdkModels } from '@devopness/sdk-js'
import styled, { css } from 'styled-components'
import { getColor } from '../../helpers/theme'

interface StatusProps {
  status: SdkModels.ActionStatus
}

interface TopicProps {
  justifySelf: 'left' | 'center' | 'right'
  isDisabled: boolean
}

interface StatusInformationProps {
  isDisabled: boolean
}

const getLightColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress:
      return getColor('progress10')
    case SdkModels.ActionStatus.Completed:
      return getColor('success10')
    case SdkModels.ActionStatus.Failed:
      return getColor('failed10')
    case SdkModels.ActionStatus.Queued:
      return getColor('queued20')
    case SdkModels.ActionStatus.Pending:
      return getColor('white')
    default:
      return getColor('white')
  }
}

const getBorderColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.InProgress:
      return getColor('progress40')
    case SdkModels.ActionStatus.Completed:
      return getColor('success40')
    case SdkModels.ActionStatus.Failed:
      return getColor('failed40')
    case SdkModels.ActionStatus.Queued:
      return getColor('queued40')
    case SdkModels.ActionStatus.Pending:
      return getColor('gray20')
    default:
      return getColor('gray20')
  }
}

const ellipsisStyle = css`
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`

export const GridWrapper = styled.div`
  position: relative;
  max-width: 100%;
  width: 100%;
  font-family: 'Roboto', sans-serif;
`

export const FirstLine = styled.div<StatusProps>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 63px;
  border-bottom-color: ${(props) => getBorderColor(props.status)};
  border-bottom-style: solid;
  border-bottom-width: 1px;
  background-color: ${(props) => getLightColor(props.status)};
  transition: all ease 0.4s;
  font-family: 'Roboto', sans-serif;
`

export const SecondLine = styled.div<StatusProps>`
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-areas: 'date user status';
  align-items: center;
  height: 42px;
  color: ${getColor('gray40')};
  font-size: 13px;
  padding: 0 30px;
  background-color: ${(props) => getLightColor(props.status)};
  border-bottom-color: ${(props) => getBorderColor(props.status)};
  border-bottom-style: solid;
  border-bottom-width: 1px;
  transition: all ease 0.4s;
`

export const TopicContent = styled.div<TopicProps>`
  opacity: ${(props) => (props.isDisabled ? 0.6 : 1)};
  justify-self: ${(props) => props.justifySelf};
  max-width: 95%;
  ${ellipsisStyle};
`

export const StatusInformation = styled.div`
  grid-area: status;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-width: fit-content;
  white-space: nowrap;

  span {
    &:first-child {
      padding-right: 15px;
    }
  }
`

export const RoundIconWrapper = styled.div`
  width: 14px;
  height: 14px;
  min-width: 14px;
  border-radius: 50%;
  margin-right: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const Status = styled.span<StatusInformationProps>`
  display: flex;
  align-items: center;
  opacity: ${(props) => (props.isDisabled ? 0.6 : 1)};
`
