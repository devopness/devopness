import React from 'react'

import { GoKey } from 'react-icons/go'
import { IoLogoBitbucket } from 'react-icons/io'
import {
  AiOutlineGitlab,
  AiOutlineDeploymentUnit
} from 'react-icons/ai'
import {
  FaAws,
  FaDigitalOcean,
  FaServer,
  FaSort,
  FaGithub,
  FaCog,
  FaLock,
  FaCubes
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
} from 'react-icons/md'
import { RiEye2Line } from 'react-icons/ri'
import { BsGearWideConnected } from 'react-icons/bs'
import { FiLogOut } from 'react-icons/fi'
import {
  DiCodeBadge,
  DiDotnet,
  DiHtml5,
  DiNodejs,
  DiPhp,
  DiLaravel,
  DiPython,
  DiDocker,
} from 'react-icons/di'

export const iconList = [
  { icon: 'aws', component: FaAws },
  { icon: 'digitalOcean', component: FaDigitalOcean },
  { icon: 'key', component: GoKey },
  { icon: 'server', component: FaServer },
  { icon: 'sortIcon', component: FaSort },
  { icon: 'github', component: FaGithub },
  { icon: 'gitlab', component: AiOutlineGitlab },
  { icon: 'bitbucket', component: IoLogoBitbucket },
  { icon: 'downArrow', component: MdKeyboardArrowDown },
  { icon: 'upArrow', component: MdKeyboardArrowUp },
  { icon: 'leftArrow', component: MdKeyboardArrowLeft },
  { icon: 'rightArrow', component: MdKeyboardArrowRight },
  { icon: 'config', component: FaCog },
  { icon: 'error', component: MdError },
  { icon: 'warning', component: MdWarning },
  { icon: 'success', component: MdCheckCircle },
  { icon: 'alarmOn', component: MdAlarmOn },
  { icon: 'delete', component: MdDelete },
  { icon: 'edit', component: MdEdit },
  { icon: 'lock', component: FaLock },
  { icon: 'eye2Line', component: RiEye2Line },
  { icon: 'cubes', component: FaCubes },
  { icon: 'security', component: MdSecurity },
  { icon: 'gearWideConnected', component: BsGearWideConnected },
  { icon: 'devices', component: MdDevices },
  { icon: 'security', component: MdSecurity },
  { icon: 'logout', component: FiLogOut },
  { icon: 'codeBadge', component: DiCodeBadge },
  { icon: 'logout', component: FiLogOut },
  { icon: 'snooze', component: MdSnooze },
  { icon: 'timeroff', component: MdTimerOff },
  { icon: 'docker', component: DiDocker },
  { icon: 'dotnetcore', component: DiCodeBadge },
  { icon: 'html', component: DiHtml5 },
  { icon: 'nodejs', component: DiNodejs },
  { icon: 'php', component: DiPhp },
  { icon: 'python', component: DiPython },
  { icon: 'aspnetcore', component: DiDotnet },
  { icon: 'laravel', component: DiLaravel },
  { icon: 'deploy', component: AiOutlineDeploymentUnit },
  { icon: 'settings', component: MdSettings }
]

const iconLoader = (iconName, fontSize) => {
  const [Icon] = iconList
    .filter(({ icon }) => (icon === iconName))
    .map(({ component }) => (component))

  return Icon ? <Icon fontSize={fontSize} /> : <></>
}

export default iconLoader
