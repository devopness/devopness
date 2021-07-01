import React from 'react'
import { GoKey, GoGitCommit } from 'react-icons/go'
import {
  AiOutlineDeploymentUnit,
  AiOutlineCheck,
  AiOutlineCloudServer,
} from 'react-icons/ai'
import { BiGitBranch } from 'react-icons/bi'
import {
  FaServer,
  FaSort,
  FaCog,
  FaLockOpen,
  FaLock,
  FaCubes,
  FaCopy,
  FaRegCopy,
  FaUserCheck,
  FaUserClock,
  FaUserTimes,
} from 'react-icons/fa'
import {
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdCheckCircle,
  MdError,
  MdWarning,
  MdAlarmOn,
  MdDelete,
  MdEdit,
  MdSecurity,
  MdDevices,
  MdSettings,
  MdSnooze,
  MdTimerOff,
  MdPersonOutline,
  MdLens,
  MdAdd,
} from 'react-icons/md'
import { RiEye2Line } from 'react-icons/ri'
import { BsFillGearFill } from 'react-icons/bs'
import { FiLogOut, FiGitBranch } from 'react-icons/fi'
import { DiCodeBadge } from 'react-icons/di'
import { GrConnect, GrLaunch } from 'react-icons/gr'

import bitbucketSVG from '../assets/images/icons_svgs/bitbucket.svg'
import bitbucketWhiteSVG from '../assets/images/icons_svgs/bitbucket_white.svg'
import githubSVG from '../assets/images/icons_svgs/github.svg'
import githubWhiteSVG from '../assets/images/icons_svgs/github_white.svg'
import gitlabSVG from '../assets/images/icons_svgs/gitlab.svg'
import c_sharpSVGsvg from '../assets/images/icons_svgs/c_sharp.svg'
import dockerSVG from '../assets/images/icons_svgs/docker.svg'
import dotnetSVG from '../assets/images/icons_svgs/dotnet.svg'
import htmlSVG from '../assets/images/icons_svgs/html.svg'
import laravelSVG from '../assets/images/icons_svgs/laravel.svg'
import nodejsSVG from '../assets/images/icons_svgs/nodejs.svg'
import phpSVG from '../assets/images/icons_svgs/php.svg'
import pythonSVG from '../assets/images/icons_svgs/python.svg'
import awsSVG from '../assets/images/icons_svgs/aws.svg'
import digitaloceanSVG from '../assets/images/icons_svgs/digitalocean.svg'

interface IconList {
  type: string
  accessor: string
  component: any
}

export const iconList: IconList[] = [
  { type: 'icon', accessor: 'key', component: GoKey },
  { type: 'icon', accessor: 'server', component: FaServer },
  { type: 'icon', accessor: 'sortIcon', component: FaSort },
  { type: 'icon', accessor: 'add', component: MdAdd },
  {
    type: 'icon',
    accessor: 'downArrow',
    component: MdKeyboardArrowDown,
  },
  { type: 'icon', accessor: 'upArrow', component: MdKeyboardArrowUp },
  {
    type: 'icon',
    accessor: 'leftArrow',
    component: MdKeyboardArrowLeft,
  },
  {
    type: 'icon',
    accessor: 'rightArrow',
    component: MdKeyboardArrowRight,
  },
  { type: 'icon', accessor: 'config', component: FaCog },
  { type: 'icon', accessor: 'userCheck', component: FaUserCheck },
  { type: 'icon', accessor: 'userClock', component: FaUserClock },
  { type: 'icon', accessor: 'userTimes', component: FaUserTimes },
  { type: 'icon', accessor: 'error', component: MdError },
  { type: 'icon', accessor: 'warning', component: MdWarning },
  { type: 'icon', accessor: 'checkCircle', component: MdCheckCircle },
  { type: 'icon', accessor: 'alarmOn', component: MdAlarmOn },
  { type: 'icon', accessor: 'delete', component: MdDelete },
  { type: 'icon', accessor: 'edit', component: MdEdit },
  { type: 'icon', accessor: 'lockOpen', component: FaLockOpen },
  { type: 'icon', accessor: 'lock', component: FaLock },
  { type: 'icon', accessor: 'eye2Line', component: RiEye2Line },
  { type: 'icon', accessor: 'cubes', component: FaCubes },
  { type: 'icon', accessor: 'security', component: MdSecurity },
  { type: 'icon', accessor: 'fillGearFill', component: BsFillGearFill },
  { type: 'icon', accessor: 'devices', component: MdDevices },
  { type: 'icon', accessor: 'logout', component: FiLogOut },
  { type: 'icon', accessor: 'codeBadge', component: DiCodeBadge },
  { type: 'icon', accessor: 'logout', component: FiLogOut },
  { type: 'icon', accessor: 'snooze', component: MdSnooze },
  { type: 'icon', accessor: 'timeroff', component: MdTimerOff },
  {
    type: 'icon',
    accessor: 'deploy',
    component: AiOutlineDeploymentUnit,
  },
  { type: 'icon', accessor: 'outlineCheck', component: AiOutlineCheck },
  { type: 'icon', accessor: 'settings', component: MdSettings },
  { type: 'icon', accessor: 'branch', component: BiGitBranch },
  { type: 'icon', accessor: 'commit', component: GoGitCommit },
  { type: 'icon', accessor: 'user', component: MdPersonOutline },
  { type: 'icon', accessor: 'copy', component: FaCopy },
  { type: 'icon', accessor: 'regCopy', component: FaRegCopy },
  { type: 'icon', accessor: 'lens', component: MdLens },
  { type: 'icon', accessor: 'launch', component: GrLaunch },
  { type: 'icon', accessor: 'connect', component: GrConnect },
  {
    type: 'icon',
    accessor: 'cloudServer',
    component: AiOutlineCloudServer,
  },
  {
    type: 'icon',
    accessor: 'gitBranch',
    component: FiGitBranch,
  },

  { type: 'image', accessor: 'github', component: githubSVG },
  { type: 'image', accessor: 'github_white', component: githubWhiteSVG },
  { type: 'image', accessor: 'gitlab', component: gitlabSVG },
  { type: 'image', accessor: 'bitbucket', component: bitbucketSVG },
  {
    type: 'image',
    accessor: 'bitbucket_white',
    component: bitbucketWhiteSVG,
  },
  { type: 'image', accessor: 'docker', component: dockerSVG },
  { type: 'image', accessor: 'dotnetcore', component: c_sharpSVGsvg },
  { type: 'image', accessor: 'html', component: htmlSVG },
  { type: 'image', accessor: 'nodejs', component: nodejsSVG },
  { type: 'image', accessor: 'php', component: phpSVG },
  { type: 'image', accessor: 'python', component: pythonSVG },
  { type: 'image', accessor: 'aspnetcore', component: dotnetSVG },
  { type: 'image', accessor: 'laravel', component: laravelSVG },
  { type: 'image', accessor: 'aws', component: awsSVG },
  {
    type: 'image',
    accessor: 'digitalocean',
    component: digitaloceanSVG,
  },
]

const iconLoader = (
  accessorName?: string,
  size?: number,
  color?: string
): JSX.Element => {
  const [Icon] = iconList.filter(({ accessor }) => accessor === accessorName)
  switch (Icon?.type) {
    case 'icon':
      const IconElement = Icon.component
      return <IconElement size={size} color={color} />
    case 'image':
      return (
        <img
          width={`${size || 12}px`}
          height={`${size || 12}px`}
          src={Icon.component}
        />
      )
  }
  return <></>
}

export default iconLoader
