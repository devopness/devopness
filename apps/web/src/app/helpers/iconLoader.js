import React from 'react'

import { GoKey } from 'react-icons/go'
import { IoLogoBitbucket } from 'react-icons/io'
import { AiOutlineGitlab } from 'react-icons/ai'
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
  MdKeyboardArrowLeft,
  MdCheckCircle,
  MdError,
  MdWarning,
  MdAlarmOn,
  MdDelete,
  MdEdit,
  MdSecurity,
  MdDevices
} from 'react-icons/md'
import { RiEye2Line } from 'react-icons/ri'
import { BsGearWideConnected } from 'react-icons/bs'

export const iconList = [
  { icon: 'aws', component: FaAws },
  { icon: 'digitalOcean', component: FaDigitalOcean },
  { icon: 'key', component: GoKey },
  { icon: 'server', component: FaServer },
  { icon: 'sortIcon', component: FaSort },
  { icon: 'gitHub', component: FaGithub },
  { icon: 'gitlab', component: AiOutlineGitlab },
  { icon: 'bitbucket', component: IoLogoBitbucket },
  { icon: 'leftArrow', component: MdKeyboardArrowLeft },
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
  { icon: 'security', component: MdSecurity }
]

const iconLoader = (iconName, fontSize) => {
  const [Icon] = iconList
    .filter(({ icon }) => (icon === iconName))
    .map(({ component }) => (component))

  return Icon ? <Icon fontSize={fontSize} /> : <></>
}

export default iconLoader
