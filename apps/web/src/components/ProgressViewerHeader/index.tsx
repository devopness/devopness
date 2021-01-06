import React from 'react'
import {
  GridWrapper,
  FirstLine,
  SecondLine,
  Title,
  TitleArrow,
  RoundIconWrapper,
  GridApplication,
  IconWrapper,
  NormalArrow,
  ApplicationTitle,
  AplicationBranch,
  StartedDate,
  User,
  Status,
  Success,
  Failed,
  EnvironmentTitle,
  LoadingBar,
  LoadingIcon,
  RoundIconLoading,
  EnvironmentWrapper,
  UserWrapper,
  DateWrapper,
  LinkTitle,
  ElipsisColor
} from './styled'
import Tooltip from '../../app/components/core/Tooltip'
import { FaCubes } from 'react-icons/fa'
import { AiOutlineCheck, AiOutlineExclamation } from 'react-icons/ai'
import { getColor } from '../../app/helpers/theme'

interface ModuleData {
  icon: JSX.Element;
  name: string;
  color: string;
}

export interface ProgressViewerHeaderData {
  actionType: string;
  status: string;
  module: ModuleData;
  moduleTitle?: string;
  titleIsLink?: boolean;
  titleLinkUrl?: string;
  environmentName: string;
  startedAt: string;
  triggeredBy: string;
  showModuleSubDescription: boolean;
  branch?: string;
  successCounter: number;
  failedCounter: number;
  isLoading: boolean;
}

const ProgressViewerHeader = (props: ProgressViewerHeaderData) => {
  const IconElement = React.createElement(props.module.icon.type, { size: 15, color: 'white' })
  const getIconColor = (status: string) => {
    switch (status) {
      case 'in-progress': return getColor('progress50')
      case 'completed': return getColor('success50')
      case 'failed': return getColor('failed50')
      default: return getColor('progress50')
    }
  }

  const iconSwitcher = (status: string) => {
    switch (status) {
      case 'completed': return <AiOutlineCheck size={10} color={'white'} />
      case 'failed': return <AiOutlineExclamation size={10} color={'white'} />
      default:
    }
  }

  const getModuleTitle = (moduleName: string, moduleTitle: string | undefined) => {
    if (moduleTitle !== undefined && moduleTitle !== '') {
      return `${moduleName}: ${moduleTitle}`
    } else {
      return moduleName
    }
  }

  if (!props.isLoading) {
    return (
      <GridWrapper>
        <FirstLine status={props.status}>
          <Title status={props.status}>
            <RoundIconWrapper color={getIconColor(props.status)}>
              {iconSwitcher(props.status)}
            </RoundIconWrapper>
            <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints title={`${props.actionType}`} simpleText>
              {props.actionType}
            </Tooltip>
          </Title>
          <TitleArrow status={props.status} />
          <GridApplication showModuleSubDescription={props.showModuleSubDescription}>
            <IconWrapper color={props.module.color}>
              {IconElement}
            </IconWrapper>
            <ElipsisColor color={(props.titleIsLink) ? getColor('applications') : getColor('gray40')}>
              <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints title={`${props.moduleTitle}`} simpleText>
                <ApplicationTitle>
                  {
                    (!props.titleIsLink)
                      ? getModuleTitle(props.module.name, props.moduleTitle)
                      : <>
                        {`${props.module.name}: `}
                        <LinkTitle href={props.titleLinkUrl}>{props.moduleTitle}</LinkTitle>
                      </>
                  }
                </ApplicationTitle>
              </Tooltip>
            </ElipsisColor>
            {(props.showModuleSubDescription) &&
              <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints title={`${props.branch}`} simpleText>
                <AplicationBranch>{props.branch}</AplicationBranch>
              </Tooltip>
            }
          </GridApplication>
          <NormalArrow status={props.status} />
          <EnvironmentWrapper>
            <IconWrapper color={getColor('environment')}>
              <FaCubes color={'white'} size={15} />
            </IconWrapper>
            <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints title={`${props.environmentName}`} simpleText>
              <EnvironmentTitle>Environment: {props.environmentName}</EnvironmentTitle>
            </Tooltip>
          </EnvironmentWrapper>
        </FirstLine>
        <SecondLine status={props.status}>
          <DateWrapper>
            <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints title={`${props.startedAt}`} simpleText>
              <StartedDate>{props.startedAt}</StartedDate>
            </Tooltip>
          </DateWrapper>
          <UserWrapper>
            <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints title={`${props.triggeredBy}`} simpleText>
              <User>{props.triggeredBy}</User>
            </Tooltip>
          </UserWrapper>
          <Status>
            <Success style={{ opacity: (props.successCounter > 0) ? '1' : '0.6' }}>
              <RoundIconWrapper color={(props.successCounter > 0) ? getColor('success50') : getColor('gray')}>
                <AiOutlineCheck size={10} color={'white'} />
              </RoundIconWrapper>
              Success: {(props.successCounter > 0) ? props.successCounter : '—'}
            </Success>
            <Failed style={{ opacity: (props.failedCounter > 0) ? '1' : '0.6' }}>
              <RoundIconWrapper color={(props.failedCounter > 0) ? getColor('failed50') : getColor('gray')}>
                <AiOutlineExclamation size={10} color={'white'} />
              </RoundIconWrapper>
              Failed: {(props.failedCounter > 0) ? props.failedCounter : '—'}
            </Failed>
          </Status>
        </SecondLine>
      </GridWrapper>
    )
  } else {
    return (
      <GridWrapper>
        <FirstLine status={'loading'}>
          <Title status={'loading'}>
            <RoundIconLoading />
            <LoadingBar width={'50px'} />
          </Title>
          <TitleArrow status={'loading'} />
          <GridApplication showModuleSubDescription={false}>
            <LoadingIcon />
            <LoadingBar width={'180px'} />
          </GridApplication>
          <NormalArrow status={'loading'} />
          <div style={{ paddingLeft: '38px', display: 'flex', alignItems: 'center' }}>
            <LoadingIcon />
            <LoadingBar width={'180px'} />
          </div>
        </FirstLine>
        <SecondLine status={'loading'} style={{ display: 'flex', justifyContent: 'space-between' }}>
          <LoadingBar width={'240px'} />
          <LoadingBar width={'240px'} />
          <LoadingBar width={'240px'} />
        </SecondLine>
      </GridWrapper>
    )
  }
}

export default ProgressViewerHeader
