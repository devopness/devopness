import { SdkModels } from '@devopness/sdk-js'
import styled, { css } from 'styled-components'
import { getColor } from 'src/helpers/theme'
import { getBorderColor } from './CrumbProgressViewer/styled'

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

const getCellColor = (status: SdkModels.ActionStatus) => {
  switch (status) {
    case SdkModels.ActionStatus.Queued:
    case SdkModels.ActionStatus.InProgress:
      return getColor('tailwind.blue.100')
    case SdkModels.ActionStatus.Completed:
      return getColor('tailwind.green.100')
    case SdkModels.ActionStatus.Pending:
    case SdkModels.ActionStatus.Waiting:
      return getColor('tailwind.yellow.100')
    case SdkModels.ActionStatus.Failed:
      return getColor('tailwind.red.100')
    case SdkModels.ActionStatus.Skipped:
      return getColor('tailwind.white')
    default:
      return getColor('tailwind.white')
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
  background-color: ${(props) => getCellColor(props.status)};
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
  color: ${getColor('tailwind.gray.600')};
  font-size: 13px;
  padding: 0 30px;
  background-color: ${(props) => getCellColor(props.status)};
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
