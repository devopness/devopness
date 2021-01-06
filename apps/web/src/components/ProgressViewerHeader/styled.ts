import styled, { css } from 'styled-components'
import { getColor } from '../../app/helpers/theme'

interface IconData {
  color: string;
}

interface StatusData {
  status: string;
}
interface ShowBranch {
  showModuleSubDescription: boolean | undefined;
}
interface loadingBarData {
  width: string;
}

const getLinetemplate = (showBranch: boolean | undefined) => {
  if (showBranch === true) {
    return 'grid'
  } else {
    return 'flex'
  }
}

const getLightColor = (status: string) => {
  switch (status) {
    case 'in-progress': return getColor('progress10')
    case 'completed': return getColor('success10')
    case 'failed': return getColor('failed10')
    case 'loading': return getColor('white')
  }
}
const getAccentColor = (status: string) => {
  switch (status) {
    case 'in-progress': return getColor('progress30')
    case 'completed': return getColor('success30')
    case 'failed': return getColor('failed30')
    case 'loading': return getColor('white')
  }
}

const getBorderColor = (status: string) => {
  switch (status) {
    case 'in-progress': return getColor('progress40')
    case 'completed': return getColor('success40')
    case 'failed': return getColor('failed40')
    case 'loading': return getColor('gray20')
  }
}

const ellipsisStyle = css`
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`

const skelleton = css`
  background-color: ${getColor('loadingSkeleton')};
  animation-name: color;
  animation-duration: 1.6s;
  animation-iteration-count: infinite;

  @keyframes color {
    0% {
      background-color: ${getColor('loadingSkeleton')};
    }
    50% {
      background-color: ${getColor('grayBackground')};
    }
    100% {
      background-color: ${getColor('loadingSkeleton')};
    }
  }
`

export const GridWrapper = styled.div`
  width: relative;
  min-width:850px;
  font-family: 'Roboto', sans-serif;
`

export const FirstLine = styled.div<StatusData>`
  background-color: ${props => getLightColor(props.status)};
  height: 63px;
  border: 1px solid ${props => getBorderColor(props.status)};
  display: flex;
  align-items: center;
  justify-content: flex-start;
  transition: all ease 0.4s;
  font-family: 'Roboto', sans-serif;
`

export const TitleArrow = styled.div<StatusData>`
  width: 44px;
  min-width: 44px;
  height: 44px;
  border: 1px solid ${props => getBorderColor(props.status)};
  border-bottom: 0px;
  border-left: 0px;
  transform: rotate(45deg);
  border-radius: 0 10px 0 0;
  margin-left: -22px;
  background-color: ${props => getAccentColor(props.status)};
  transition: all ease 0.4s;
`

export const Title = styled.span<StatusData>`
  max-width: 85px;
  min-width: 85px;
  height: 100%;
  background-color: ${props => getAccentColor(props.status)};
  font-size: 14px;
  font-weight: Bold;
  color: ${getColor('gray40')};
  display: flex;
  align-items: center;
  justify-content: flex-start;
  z-index: 3;
  padding: 0 8px 0 30px;
  transition: all ease 0.4s;
  ${ellipsisStyle}
`

export const RoundIconWrapper = styled.div<IconData>`
  width: 14px;
  height: 14px;
  min-width: 14px;
  border-radius: 50%;
  background-color: ${props => props.color};
  margin-right: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`
export const LinkTitle = styled.a`
  cursor: pointer;
  color: ${getColor('applications')};
  font-weight: bold;
  font-size: 14px;
  text-decoration:none;
`

export const ElipsisColor = styled.div<IconData>`
  display: contents;
  color: ${props => props.color};
  ${ellipsisStyle}
`

export const GridApplication = styled.div<ShowBranch>`
  max-width: 38%;
  min-width: 38%;
  padding: 0 8px 0 38px;
  display: ${props => getLinetemplate(props.showModuleSubDescription)};
  grid-template: 17px 16px / 24px 1fr;
  grid-template-areas:
    'icon title'
    'icon branch';
  align-items: center;
  color: ${getColor('gray40')};
  transition: all ease 0.4s;
`

export const IconWrapper = styled.div<IconData>`
  width: 24px;
  min-width: 24px;
  height: 24px;
  background-color: ${props => props.color};
  border-radius: 4px;
  grid-area: icon;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const NormalArrow = styled.div<StatusData>`
  width: 44px;
  min-width: 44px;
  height: 44px;
  border: 1px solid ${props => getBorderColor(props.status)};
  border-bottom: 0px;
  border-left: 0px;
  transform: rotate(45deg);
  border-radius: 0 10px 0 0;
  margin-left: -22px;
`

export const ApplicationTitle = styled.span`
  font-size: 14px;
  font-weight: bold;
  grid-area: title;
  padding-left: 15px;
  color: ${getColor('gray40')};
`

export const AplicationBranch = styled.span`
  font-size: 13px;
  grid-area: branch;
  padding-left: 15px;
  ${ellipsisStyle}
`

export const SecondLine = styled.div<StatusData>`
  background-color: ${props => getLightColor(props.status)};
  height: 42px;
  border: 1px solid ${props => getBorderColor(props.status)};
  border-top: none;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-areas: 'date user status';
  color: ${getColor('gray40')};
  font-size: 13px;
  align-items: center;
  padding: 0 30px;
  transition: all ease 0.4s;
`

export const DateWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  margin-right: 30px;
  grid-area: date;
`

export const StartedDate = styled.span`
  ${ellipsisStyle}
`

export const UserWrapper = styled.div`
  display: flex;
  max-width: 95%;
  justify-content: center;
  grid-area: user;
`

export const User = styled.span`
  ${ellipsisStyle}
`

export const Status = styled.div`
  grid-area: status;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-width: fit-content;
  white-space: nowrap;
`

export const Success = styled.div`
  display: flex;
  align-items: center;
`

export const Failed = styled.div`
  display: flex;
  align-items: center;
  padding-left: 15px;
`

export const EnvironmentWrapper = styled.div`
  padding-left: 38px;
  display: flex;
  align-items: center;
  max-width: 30%;
  padding-right: 30px;
`

export const EnvironmentTitle = styled.span`
  color: ${getColor('gray40')};
  font-weight: bold;
  font-size: 14px;
  padding-left: 15px;
  margin-right: 30px;
  ${ellipsisStyle}
`

export const LoadingBar = styled.div<loadingBarData>`
  width: ${props => props.width};
  height: 12px;
  border-radius: 2px;
  ${skelleton}
`

export const LoadingIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 4px;
  margin-right: 15px;
  ${skelleton}
`

export const RoundIconLoading = styled.div`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  margin-right: 10px;
  ${skelleton}
`
